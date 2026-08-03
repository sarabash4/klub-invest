export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          role: Database["public"]["Enums"]["app_role"];
          is_active: boolean;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          phone?: string | null;
          role?: Database["public"]["Enums"]["app_role"];
          is_active?: boolean;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string;
          phone?: string | null;
          role?: Database["public"]["Enums"]["app_role"];
          is_active?: boolean;
          avatar_url?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          location: string;
          status: Database["public"]["Enums"]["project_status"];
          cover_image_path: string | null;
          completion_date: string | null;
          starting_price: number | null;
          amenities: Json;
          is_public: boolean;
          display_order: number;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          location: string;
          status?: Database["public"]["Enums"]["project_status"];
          cover_image_path?: string | null;
          completion_date?: string | null;
          starting_price?: number | null;
          amenities?: Json;
          is_public?: boolean;
          display_order?: number;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          slug?: string;
          description?: string | null;
          location?: string;
          status?: Database["public"]["Enums"]["project_status"];
          cover_image_path?: string | null;
          completion_date?: string | null;
          starting_price?: number | null;
          amenities?: Json;
          is_public?: boolean;
          display_order?: number;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      buildings: {
        Row: {
          id: string;
          project_id: string;
          name: string;
          slug: string;
          floors: number;
          description: string | null;
          cover_image_path: string | null;
          status: Database["public"]["Enums"]["building_status"];
          construction_progress: number;
          is_public: boolean;
          display_order: number;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          name: string;
          slug: string;
          floors: number;
          description?: string | null;
          cover_image_path?: string | null;
          status?: Database["public"]["Enums"]["building_status"];
          construction_progress?: number;
          is_public?: boolean;
          display_order?: number;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          project_id?: string;
          name?: string;
          slug?: string;
          floors?: number;
          description?: string | null;
          cover_image_path?: string | null;
          status?: Database["public"]["Enums"]["building_status"];
          construction_progress?: number;
          is_public?: boolean;
          display_order?: number;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      apartments: {
        Row: {
          id: string;
          building_id: string;
          apartment_number: string;
          floor: number;
          bedrooms: number;
          bathrooms: number;
          area_sqm: number;
          price: number;
          status: Database["public"]["Enums"]["apartment_status"];
          description: string | null;
          amenities: Json;
          floor_plan_path: string | null;
          is_public: boolean;
          published_at: string | null;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          building_id: string;
          apartment_number: string;
          floor: number;
          bedrooms: number;
          bathrooms: number;
          area_sqm: number;
          price: number;
          status?: Database["public"]["Enums"]["apartment_status"];
          description?: string | null;
          amenities?: Json;
          floor_plan_path?: string | null;
          is_public?: boolean;
          published_at?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          building_id?: string;
          apartment_number?: string;
          floor?: number;
          bedrooms?: number;
          bathrooms?: number;
          area_sqm?: number;
          price?: number;
          status?: Database["public"]["Enums"]["apartment_status"];
          description?: string | null;
          amenities?: Json;
          floor_plan_path?: string | null;
          is_public?: boolean;
          published_at?: string | null;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      apartment_images: {
        Row: {
          id: string;
          apartment_id: string;
          storage_path: string;
          alt_text: string | null;
          sort_order: number;
          is_cover: boolean;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          apartment_id: string;
          storage_path: string;
          alt_text?: string | null;
          sort_order?: number;
          is_cover?: boolean;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          apartment_id?: string;
          storage_path?: string;
          alt_text?: string | null;
          sort_order?: number;
          is_cover?: boolean;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          message: string;
          preferred_apartment_id: string | null;
          status: Database["public"]["Enums"]["inquiry_status"];
          assigned_to: string | null;
          is_archived: boolean;
          source: string;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email?: string | null;
          message: string;
          preferred_apartment_id?: string | null;
          status?: Database["public"]["Enums"]["inquiry_status"];
          assigned_to?: string | null;
          is_archived?: boolean;
          source?: string;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          phone?: string;
          email?: string | null;
          message?: string;
          preferred_apartment_id?: string | null;
          status?: Database["public"]["Enums"]["inquiry_status"];
          assigned_to?: string | null;
          is_archived?: boolean;
          source?: string;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_employee: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      get_my_role: {
        Args: Record<PropertyKey, never>;
        Returns: Database["public"]["Enums"]["app_role"] | null;
      };
    };
    Enums: {
      app_role: "admin" | "manager" | "sales_agent";
      project_status: "planning" | "active" | "completed" | "on_hold";
      building_status: "planning" | "active" | "completed" | "on_hold";
      apartment_status: "available" | "reserved" | "sold";
      inquiry_status: "new" | "assigned" | "in_progress" | "completed" | "archived";
      customer_status: "new" | "contacted" | "meeting_scheduled" | "closed";
      payment_status: "pending" | "partial" | "paid" | "overdue" | "cancelled";
    };
    CompositeTypes: Record<string, never>;
  };
};
