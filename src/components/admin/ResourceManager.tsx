import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, Loader2, Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useRows, useSaveRow, useDeleteRow, uploadMedia, type TableName } from "@/lib/admin";

export type FieldType =
  "text" | "textarea" | "number" | "select" | "switch" | "tags" | "image" | "images";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  options?: { label: string; value: string }[];
  step?: number | "any";
  min?: number;
  max?: number;
  required?: boolean;
  full?: boolean;
  placeholder?: string;
}

export interface Column {
  name: string;
  label: string;
  render?: (row: Row) => ReactNode;
}

export type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

function GalleryThumbnail({ url, index }: { url: string; index: number }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="flex h-16 w-24 items-start justify-center rounded-lg bg-muted px-1 pt-1 text-center text-xs text-muted-foreground">
      Image unavailable
    </div>
  ) : (
    <img
      src={url}
      alt={`Gallery photo ${index + 1}`}
      className="h-16 w-24 rounded-lg object-cover"
      onError={() => setFailed(true)}
    />
  );
}

interface Props {
  table: TableName;
  title: string;
  subtitle?: string;
  columns: Column[];
  fields: Field[];
  defaults?: Row;
  canCreate?: boolean;
  rowActions?: (row: Row) => ReactNode;
  transform?: (values: Row) => Row;
  order?: string;
  bucket?: string;
  emptyState?: ReactNode;
}

export function ResourceManager({
  table,
  title,
  subtitle,
  columns,
  fields,
  defaults = {},
  canCreate = true,
  rowActions,
  order,
  transform,
  bucket = "media",
  emptyState = "Nothing here yet.",
}: Props) {
  const {
    data: rows = [],
    isLoading,
    isError,
    refetch,
  } = useRows(table, {
    order: order ?? "created_at",
  });
  const save = useSaveRow(table);
  const remove = useDeleteRow(table);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [values, setValues] = useState<Row>(defaults);
  const [uploading, setUploading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  function openNew() {
    setSaveError(null);
    setEditing(null);
    setValues({ ...defaults });
    setOpen(true);
  }

  function openEdit(row: Row) {
    setSaveError(null);
    setEditing(row);
    setValues({ ...row });
    setOpen(true);
  }

  function set(name: string, value: unknown) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function moveImage(field: string, from: number, to: number) {
    const images = [...((values[field] as string[]) ?? [])];
    if (to < 0 || to >= images.length) return;
    const [image] = images.splice(from, 1);
    if (image === undefined) return;
    images.splice(to, 0, image);
    set(field, images);
  }

  async function handleUpload(field: Field, files: FileList | null) {
    if (!files?.length || uploading || save.isPending) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const url = await uploadMedia(file, bucket);
        setValues((current) => ({
          ...current,
          [field.name]: field.type === "images" ? [...(current[field.name] ?? []), url] : url,
        }));
      }
      toast.success("Uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (uploading || save.isPending) return;
    setSaveError(null);
    const invalid = e.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      "input:invalid, textarea:invalid",
    );
    if (invalid) {
      const label = fields.find((field) => field.name === invalid.id)?.label;
      setSaveError(label ? `${label} — ${invalid.validationMessage}` : invalid.validationMessage);
      invalid.reportValidity();
      return;
    }
    const payload: Row = {};
    for (const f of fields) {
      let v = values[f.name];
      if (f.type === "number") v = v === "" || v == null ? null : Number(v);
      if (f.type === "switch") v = Boolean(v);
      if (f.type === "tags" && typeof v === "string")
        v = v
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean);
      if (v === "") v = null;
      payload[f.name] = v ?? (f.type === "tags" || f.type === "images" ? [] : null);
    }
    save.mutate(
      {
        id: editing?.["id"] as string | undefined,
        values: transform ? transform(payload) : payload,
      },
      {
        onSuccess: () => setOpen(false),
        onError: (error) => setSaveError(error.message || "Could not save. Please try again."),
      },
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {canCreate && (
          <Button onClick={openNew} className="bg-gradient-gold text-charcoal">
            <Plus className="mr-2 h-4 w-4" /> Add new
          </Button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60">
                {columns.map((c) => (
                  <TableHead key={c.name} className="whitespace-nowrap">
                    {c.label}
                  </TableHead>
                ))}
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} className="py-10 text-center">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin text-muted-foreground" />
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && rows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={columns.length + 1}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    {isError ? (
                      <div className="space-y-3">
                        <p>Could not load {title.toLowerCase()}.</p>
                        <Button variant="outline" onClick={() => void refetch()}>
                          Retry
                        </Button>
                      </div>
                    ) : (
                      emptyState
                    )}
                  </TableCell>
                </TableRow>
              )}
              {(rows as Row[]).map((row) => (
                <TableRow key={row["id"] as string} className="hover:bg-accent/40">
                  {columns.map((c) => (
                    <TableCell key={c.name} className="max-w-xs truncate">
                      {c.render ? c.render(row) : String(row[c.name] ?? "—")}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {rowActions?.(row)}
                      <Button size="icon" variant="ghost" onClick={() => openEdit(row)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          if (confirm("Delete this record permanently?"))
                            remove.mutate(row["id"] as string);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={open} onOpenChange={(next) => !uploading && !save.isPending && setOpen(next)}>
        <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? `Edit ${title}` : `New ${title}`}</DialogTitle>
          </DialogHeader>
          <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={f.full ? "sm:col-span-2 space-y-2" : "space-y-2"}>
                <Label htmlFor={f.name}>{f.label}</Label>
                {f.type === "textarea" && (
                  <Textarea
                    id={f.name}
                    rows={5}
                    maxLength={8000}
                    value={values[f.name] ?? ""}
                    onChange={(e) => set(f.name, e.target.value)}
                    required={f.required}
                  />
                )}
                {(f.type === "text" || f.type === "number") && (
                  <Input
                    id={f.name}
                    type={f.type === "number" ? "number" : "text"}
                    step={f.step}
                    min={f.min}
                    max={f.max}
                    maxLength={f.type === "text" ? 500 : undefined}
                    placeholder={f.placeholder}
                    value={values[f.name] ?? ""}
                    onChange={(e) => set(f.name, e.target.value)}
                    required={f.required}
                  />
                )}
                {f.type === "tags" && (
                  <Input
                    id={f.name}
                    placeholder="Comma separated"
                    maxLength={1000}
                    value={
                      Array.isArray(values[f.name])
                        ? (values[f.name] as string[]).join(", ")
                        : (values[f.name] ?? "")
                    }
                    onChange={(e) => set(f.name, e.target.value)}
                  />
                )}
                {f.type === "select" && (
                  <Select value={values[f.name] ?? ""} onValueChange={(v) => set(f.name, v)}>
                    <SelectTrigger id={f.name}>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {(f.options ?? []).map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {f.type === "switch" && (
                  <div className="flex h-10 items-center">
                    <Switch
                      id={f.name}
                      checked={Boolean(values[f.name])}
                      onCheckedChange={(v) => set(f.name, v)}
                    />
                  </div>
                )}
                {(f.type === "image" || f.type === "images") && (
                  <div className="space-y-2">
                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-muted-foreground hover:border-gold">
                      {uploading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      {uploading
                        ? "Uploading…"
                        : f.type === "images"
                          ? "Upload files"
                          : "Upload file"}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploading || save.isPending}
                        className="hidden"
                        multiple={f.type === "images"}
                        onChange={(e) => {
                          void handleUpload(f, e.currentTarget.files);
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {f.type === "image" && values[f.name] && (
                      <img
                        src={values[f.name] as string}
                        alt={f.label}
                        className="h-20 w-32 rounded-lg object-cover"
                      />
                    )}
                    {f.type === "images" && (
                      <div className="flex flex-wrap gap-2">
                        {((values[f.name] as string[]) ?? []).map((url, i) => (
                          <div key={url + i} className="relative">
                            <GalleryThumbnail url={url} index={i} />
                            <button
                              type="button"
                              aria-label="Remove image"
                              onClick={() =>
                                set(
                                  f.name,
                                  ((values[f.name] as string[]) ?? []).filter((_, j) => j !== i),
                                )
                              }
                              className="absolute -right-2 -top-2 rounded-full bg-destructive px-1.5 text-xs text-destructive-foreground"
                            >
                              x
                            </button>
                            <div className="absolute inset-x-1 bottom-1 flex justify-between">
                              <button
                                type="button"
                                aria-label="Move image left"
                                disabled={i === 0}
                                onClick={() => moveImage(f.name, i, i - 1)}
                                className="rounded-full bg-charcoal/85 p-1 text-gold disabled:opacity-30"
                              >
                                <ChevronLeft className="size-3" />
                              </button>
                              <button
                                type="button"
                                aria-label="Move image right"
                                disabled={i === ((values[f.name] as string[]) ?? []).length - 1}
                                onClick={() => moveImage(f.name, i, i + 1)}
                                className="rounded-full bg-charcoal/85 p-1 text-gold disabled:opacity-30"
                              >
                                <ChevronRight className="size-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {saveError && (
              <p
                role="alert"
                className="rounded-md bg-destructive/10 p-3 text-sm text-destructive sm:col-span-2"
              >
                {saveError}
              </p>
            )}
            <DialogFooter className="sm:col-span-2">
              <Button
                type="button"
                variant="outline"
                disabled={uploading || save.isPending}
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={uploading || save.isPending}
                className="bg-gradient-gold text-charcoal"
              >
                {save.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
