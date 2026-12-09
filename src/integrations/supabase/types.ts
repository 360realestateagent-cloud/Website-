export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15";
  };
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string;
          created_at: string;
          entity: string | null;
          entity_id: string | null;
          id: string;
          user_id: string | null;
        };
        Insert: {
          action: string;
          created_at?: string;
          entity?: string | null;
          entity_id?: string | null;
          id?: string;
          user_id?: string | null;
        };
        Update: {
          action?: string;
          created_at?: string;
          entity?: string | null;
          entity_id?: string | null;
          id?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      agents: {
        Row: {
          bio: string | null;
          created_at: string;
          deals_count: number | null;
          email: string | null;
          experience_years: number | null;
          facebook: string | null;
          id: string;
          instagram: string | null;
          is_active: boolean;
          linkedin: string | null;
          name: string;
          phone: string | null;
          photo_url: string | null;
          rating: number | null;
          role_title: string | null;
          sort_order: number;
          updated_at: string;
          user_id: string | null;
          whatsapp: string | null;
        };
        Insert: {
          bio?: string | null;
          created_at?: string;
          deals_count?: number | null;
          email?: string | null;
          experience_years?: number | null;
          facebook?: string | null;
          id?: string;
          instagram?: string | null;
          is_active?: boolean;
          linkedin?: string | null;
          name: string;
          phone?: string | null;
          photo_url?: string | null;
          rating?: number | null;
          role_title?: string | null;
          sort_order?: number;
          updated_at?: string;
          user_id?: string | null;
          whatsapp?: string | null;
        };
        Update: {
          bio?: string | null;
          created_at?: string;
          deals_count?: number | null;
          email?: string | null;
          experience_years?: number | null;
          facebook?: string | null;
          id?: string;
          instagram?: string | null;
          is_active?: boolean;
          linkedin?: string | null;
          name?: string;
          phone?: string | null;
          photo_url?: string | null;
          rating?: number | null;
          role_title?: string | null;
          sort_order?: number;
          updated_at?: string;
          user_id?: string | null;
          whatsapp?: string | null;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          author: string | null;
          author_id: string | null;
          category: string | null;
          content: string | null;
          cover_image: string | null;
          created_at: string;
          excerpt: string | null;
          featured: boolean;
          id: string;
          published: boolean;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          tags: string[];
          title: string;
          updated_at: string;
        };
        Insert: {
          author?: string | null;
          author_id?: string | null;
          category?: string | null;
          content?: string | null;
          cover_image?: string | null;
          created_at?: string;
          excerpt?: string | null;
          featured?: boolean;
          id?: string;
          published?: boolean;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          tags?: string[];
          title: string;
          updated_at?: string;
        };
        Update: {
          author?: string | null;
          author_id?: string | null;
          category?: string | null;
          content?: string | null;
          cover_image?: string | null;
          created_at?: string;
          excerpt?: string | null;
          featured?: boolean;
          id?: string;
          published?: boolean;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          created_at: string;
          icon: string | null;
          id: string;
          name: string;
          slug: string;
          sort_order: number;
        };
        Insert: {
          created_at?: string;
          icon?: string | null;
          id?: string;
          name: string;
          slug: string;
          sort_order?: number;
        };
        Update: {
          created_at?: string;
          icon?: string | null;
          id?: string;
          name?: string;
          slug?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      cities: {
        Row: {
          created_at: string;
          district_id: string | null;
          id: string;
          name: string;
        };
        Insert: {
          created_at?: string;
          district_id?: string | null;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          district_id?: string | null;
          id?: string;
          name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cities_district_id_fkey";
            columns: ["district_id"];
            isOneToOne: false;
            referencedRelation: "districts";
            referencedColumns: ["id"];
          },
        ];
      };
      contact_messages: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          is_archived: boolean;
          is_read: boolean;
          message: string;
          name: string;
          phone: string | null;
          subject: string | null;
        };
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          is_archived?: boolean;
          is_read?: boolean;
          message: string;
          name: string;
          phone?: string | null;
          subject?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          is_archived?: boolean;
          is_read?: boolean;
          message?: string;
          name?: string;
          phone?: string | null;
          subject?: string | null;
        };
        Relationships: [];
      };
      districts: {
        Row: {
          created_at: string;
          id: string;
          name: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      happy_customers_gallery: {
        Row: {
          caption: string | null;
          created_at: string;
          customer_name: string | null;
          id: string;
          image_url: string;
          location: string | null;
          published: boolean;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          caption?: string | null;
          created_at?: string;
          customer_name?: string | null;
          id?: string;
          image_url: string;
          location?: string | null;
          published?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          caption?: string | null;
          created_at?: string;
          customer_name?: string | null;
          id?: string;
          image_url?: string;
          location?: string | null;
          published?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          agent_id: string | null;
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          phone: string | null;
          property_id: string | null;
          reply: string | null;
          status: Database["public"]["Enums"]["inquiry_status"];
          updated_at: string;
        };
        Insert: {
          agent_id?: string | null;
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          phone?: string | null;
          property_id?: string | null;
          reply?: string | null;
          status?: Database["public"]["Enums"]["inquiry_status"];
          updated_at?: string;
        };
        Update: {
          agent_id?: string | null;
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          phone?: string | null;
          property_id?: string | null;
          reply?: string | null;
          status?: Database["public"]["Enums"]["inquiry_status"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "inquiries_agent_id_fkey";
            columns: ["agent_id"];
            isOneToOne: false;
            referencedRelation: "agents";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          email: string | null;
          full_name: string | null;
          id: string;
          is_active: boolean;
          phone: string | null;
          updated_at: string;
          whatsapp: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id: string;
          is_active?: boolean;
          phone?: string | null;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id?: string;
          is_active?: boolean;
          phone?: string | null;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Relationships: [];
      };
      properties: {
        Row: {
          address: string | null;
          agent_id: string | null;
          amenities: string[];
          bathrooms: number | null;
          bedrooms: number | null;
          category_id: string | null;
          city: string | null;
          created_at: string;
          created_by: string | null;
          description: string | null;
          district: string | null;
          featured: boolean;
          floor_area: string | null;
          floor_plan_url: string | null;
          google_maps_url: string | null;
          id: string;
          images: string[];
          land_size: string | null;
          listing_type: Database["public"]["Enums"]["listing_type"];
          parking: number | null;
          price: number;
          price_label: string | null;
          property_type: string | null;
          slug: string | null;
          status: Database["public"]["Enums"]["property_status"];
          title: string;
          tour_360_url: string | null;
          updated_at: string;
          verified: boolean;
          views: number;
          youtube_url: string | null;
        };
        Insert: {
          address?: string | null;
          agent_id?: string | null;
          amenities?: string[];
          bathrooms?: number | null;
          bedrooms?: number | null;
          category_id?: string | null;
          city?: string | null;
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          district?: string | null;
          featured?: boolean;
          floor_area?: string | null;
          floor_plan_url?: string | null;
          google_maps_url?: string | null;
          id?: string;
          images?: string[];
          land_size?: string | null;
          listing_type?: Database["public"]["Enums"]["listing_type"];
          parking?: number | null;
          price?: number;
          price_label?: string | null;
          property_type?: string | null;
          slug?: string | null;
          status?: Database["public"]["Enums"]["property_status"];
          title: string;
          tour_360_url?: string | null;
          updated_at?: string;
          verified?: boolean;
          views?: number;
          youtube_url?: string | null;
        };
        Update: {
          address?: string | null;
          agent_id?: string | null;
          amenities?: string[];
          bathrooms?: number | null;
          bedrooms?: number | null;
          category_id?: string | null;
          city?: string | null;
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          district?: string | null;
          featured?: boolean;
          floor_area?: string | null;
          floor_plan_url?: string | null;
          google_maps_url?: string | null;
          id?: string;
          images?: string[];
          land_size?: string | null;
          listing_type?: Database["public"]["Enums"]["listing_type"];
          parking?: number | null;
          price?: number;
          price_label?: string | null;
          property_type?: string | null;
          slug?: string | null;
          status?: Database["public"]["Enums"]["property_status"];
          title?: string;
          tour_360_url?: string | null;
          updated_at?: string;
          verified?: boolean;
          views?: number;
          youtube_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "properties_agent_id_fkey";
            columns: ["agent_id"];
            isOneToOne: false;
            referencedRelation: "agents";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "properties_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      reviews: {
        Row: {
          approved: boolean;
          city: string | null;
          content: string;
          created_at: string;
          featured: boolean;
          id: string;
          name: string;
          rating: number;
        };
        Insert: {
          approved?: boolean;
          city?: string | null;
          content: string;
          created_at?: string;
          featured?: boolean;
          id?: string;
          name: string;
          rating?: number;
        };
        Update: {
          approved?: boolean;
          city?: string | null;
          content?: string;
          created_at?: string;
          featured?: boolean;
          id?: string;
          name?: string;
          rating?: number;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          updated_at: string;
          value: Json;
        };
        Insert: {
          key: string;
          updated_at?: string;
          value?: Json;
        };
        Update: {
          key?: string;
          updated_at?: string;
          value?: Json;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "agent" | "user";
      inquiry_status: "new" | "assigned" | "replied" | "closed";
      listing_type: "sale" | "rent";
      property_status: "pending" | "approved" | "rejected" | "sold" | "rented" | "draft";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "agent", "user"],
      inquiry_status: ["new", "assigned", "replied", "closed"],
      listing_type: ["sale", "rent"],
      property_status: ["pending", "approved", "rejected", "sold", "rented", "draft"],
    },
  },
} as const;
