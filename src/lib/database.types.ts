export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          after_json: Json | null
          before_json: Json | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          request_id: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          after_json?: Json | null
          before_json?: Json | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          request_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_json?: Json | null
          before_json?: Json | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          content: Json | null
          created_at: string
          faqs: Json | null
          id: string
          meta_description: string | null
          meta_title: string | null
          name: string
          normalized_name: string
          state_id: string | null
        }
        Insert: {
          content?: Json | null
          created_at?: string
          faqs?: Json | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          name: string
          normalized_name: string
          state_id?: string | null
        }
        Update: {
          content?: Json | null
          created_at?: string
          faqs?: Json | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          normalized_name?: string
          state_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cities_state_id_fkey"
            columns: ["state_id"]
            isOneToOne: false
            referencedRelation: "states"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          property_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          property_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          property_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      inquiries: {
        Row: {
          assigned_to: string | null
          contact_hash: string | null
          created_at: string
          id: string
          idempotency_key: string
          message: string | null
          property_id: string | null
          requester_id: string | null
          status: Database["public"]["Enums"]["inquiry_status"]
          type: Database["public"]["Enums"]["inquiry_type"]
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          contact_hash?: string | null
          created_at?: string
          id?: string
          idempotency_key: string
          message?: string | null
          property_id?: string | null
          requester_id?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          type: Database["public"]["Enums"]["inquiry_type"]
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          contact_hash?: string | null
          created_at?: string
          id?: string
          idempotency_key?: string
          message?: string | null
          property_id?: string | null
          requester_id?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          type?: Database["public"]["Enums"]["inquiry_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inquiries_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      localities: {
        Row: {
          city_id: string | null
          content: Json | null
          created_at: string
          faqs: Json | null
          id: string
          lat: number | null
          lng: number | null
          meta_description: string | null
          meta_title: string | null
          name: string
          normalized_name: string
          pincode: string | null
          provider_place_id: string | null
        }
        Insert: {
          city_id?: string | null
          content?: Json | null
          created_at?: string
          faqs?: Json | null
          id?: string
          lat?: number | null
          lng?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          normalized_name: string
          pincode?: string | null
          provider_place_id?: string | null
        }
        Update: {
          city_id?: string | null
          content?: Json | null
          created_at?: string
          faqs?: Json | null
          id?: string
          lat?: number | null
          lng?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          normalized_name?: string
          pincode?: string | null
          provider_place_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "localities_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      location_aliases: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          normalized_alias: string
        }
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          normalized_alias: string
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          normalized_alias?: string
        }
        Relationships: []
      }
      moderation_reviews: {
        Row: {
          created_at: string
          decision: string
          id: string
          notes: string | null
          property_id: string | null
          reason_code: string | null
          reviewer_id: string | null
        }
        Insert: {
          created_at?: string
          decision: string
          id?: string
          notes?: string | null
          property_id?: string | null
          reason_code?: string | null
          reviewer_id?: string | null
        }
        Update: {
          created_at?: string
          decision?: string
          id?: string
          notes?: string | null
          property_id?: string | null
          reason_code?: string | null
          reviewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "moderation_reviews_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "moderation_reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_location_requests: {
        Row: {
          created_at: string
          id: string
          parent_city_id: string | null
          raw_input: string
          resolved_location_id: string | null
          status: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          parent_city_id?: string | null
          raw_input: string
          resolved_location_id?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          parent_city_id?: string | null
          raw_input?: string
          resolved_location_id?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pending_location_requests_parent_city_id_fkey"
            columns: ["parent_city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_location_requests_resolved_location_id_fkey"
            columns: ["resolved_location_id"]
            isOneToOne: false
            referencedRelation: "localities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_location_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          mobile: string | null
          name: string | null
          notification_email: boolean | null
          notification_sms: boolean | null
          notification_whatsapp: boolean | null
          role: Database["public"]["Enums"]["user_role"]
          status: Database["public"]["Enums"]["user_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id: string
          mobile?: string | null
          name?: string | null
          notification_email?: boolean | null
          notification_sms?: boolean | null
          notification_whatsapp?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          status?: Database["public"]["Enums"]["user_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          mobile?: string | null
          name?: string | null
          notification_email?: boolean | null
          notification_sms?: boolean | null
          notification_whatsapp?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          status?: Database["public"]["Enums"]["user_status"]
          updated_at?: string
        }
        Relationships: []
      }
      properties: {
        Row: {
          address: string | null
          area: number | null
          category: Database["public"]["Enums"]["property_category"]
          city_id: string | null
          completion_score: number | null
          created_at: string
          description: string | null
          duplicate_score: number | null
          fingerprint: string | null
          id: string
          is_featured: boolean | null
          is_verified: boolean | null
          lat: number | null
          lng: number | null
          locality_id: string | null
          owner_id: string | null
          price: number | null
          purpose: Database["public"]["Enums"]["property_purpose"]
          state_id: string | null
          status: Database["public"]["Enums"]["property_status"]
          title: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          area?: number | null
          category: Database["public"]["Enums"]["property_category"]
          city_id?: string | null
          completion_score?: number | null
          created_at?: string
          description?: string | null
          duplicate_score?: number | null
          fingerprint?: string | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean | null
          lat?: number | null
          lng?: number | null
          locality_id?: string | null
          owner_id?: string | null
          price?: number | null
          purpose: Database["public"]["Enums"]["property_purpose"]
          state_id?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          title?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          area?: number | null
          category?: Database["public"]["Enums"]["property_category"]
          city_id?: string | null
          completion_score?: number | null
          created_at?: string
          description?: string | null
          duplicate_score?: number | null
          fingerprint?: string | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean | null
          lat?: number | null
          lng?: number | null
          locality_id?: string | null
          owner_id?: string | null
          price?: number | null
          purpose?: Database["public"]["Enums"]["property_purpose"]
          state_id?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "properties_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_locality_id_fkey"
            columns: ["locality_id"]
            isOneToOne: false
            referencedRelation: "localities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_state_id_fkey"
            columns: ["state_id"]
            isOneToOne: false
            referencedRelation: "states"
            referencedColumns: ["id"]
          },
        ]
      }
      property_features: {
        Row: {
          age: string | null
          balconies: number | null
          bathrooms: number | null
          bedrooms: number | null
          floor: number | null
          furnishing: string | null
          parking: string | null
          possession: string | null
          property_id: string
          total_floors: number | null
        }
        Insert: {
          age?: string | null
          balconies?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          floor?: number | null
          furnishing?: string | null
          parking?: string | null
          possession?: string | null
          property_id: string
          total_floors?: number | null
        }
        Update: {
          age?: string | null
          balconies?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          floor?: number | null
          furnishing?: string | null
          parking?: string | null
          possession?: string | null
          property_id?: string
          total_floors?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "property_features_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: true
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_media: {
        Row: {
          checksum: string | null
          created_at: string
          id: string
          moderation_status: string | null
          property_id: string | null
          sort_order: number | null
          storage_key: string
          type: string
        }
        Insert: {
          checksum?: string | null
          created_at?: string
          id?: string
          moderation_status?: string | null
          property_id?: string | null
          sort_order?: number | null
          storage_key: string
          type: string
        }
        Update: {
          checksum?: string | null
          created_at?: string
          id?: string
          moderation_status?: string | null
          property_id?: string | null
          sort_order?: number | null
          storage_key?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_media_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_views: {
        Row: {
          created_at: string
          id: string
          property_id: string | null
          session_id: string | null
          viewer_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          property_id?: string | null
          session_id?: string | null
          viewer_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          property_id?: string | null
          session_id?: string | null
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_views_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_views_viewer_id_fkey"
            columns: ["viewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_visits: {
        Row: {
          confirmed_at: string | null
          created_at: string
          id: string
          notes: string | null
          property_id: string | null
          requested_at: string
          requester_id: string | null
          status: Database["public"]["Enums"]["visit_status"]
          updated_at: string
        }
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          property_id?: string | null
          requested_at: string
          requester_id?: string | null
          status?: Database["public"]["Enums"]["visit_status"]
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          property_id?: string | null
          requested_at?: string
          requester_id?: string | null
          status?: Database["public"]["Enums"]["visit_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_visits_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_visits_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      states: {
        Row: {
          code: string
          created_at: string
          id: string
          name: string
          normalized_name: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          name: string
          normalized_name: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          name?: string
          normalized_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      inquiry_status:
        | "new"
        | "in_progress"
        | "converted"
        | "closed"
        | "rejected"
      inquiry_type: "contact" | "callback" | "whatsapp"
      property_category:
        | "apartment"
        | "house"
        | "villa"
        | "plot"
        | "office"
        | "shop"
        | "showroom"
        | "warehouse"
        | "land"
      property_purpose: "sale" | "rent"
      property_status:
        | "DRAFT"
        | "SUBMITTED"
        | "UNDER_REVIEW"
        | "CHANGES_REQUIRED"
        | "REJECTED"
        | "APPROVED"
        | "PUBLISHED"
        | "UNPUBLISHED"
        | "EXPIRED"
        | "ARCHIVED"
        | "WITHDRAWN"
      user_role:
        | "visitor"
        | "buyer_tenant"
        | "owner"
        | "agent_builder"
        | "moderator"
        | "admin"
      user_status: "active" | "suspended" | "pending_verification"
      visit_status:
        | "requested"
        | "confirmed"
        | "completed"
        | "cancelled"
        | "no_show"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      inquiry_status: ["new", "in_progress", "converted", "closed", "rejected"],
      inquiry_type: ["contact", "callback", "whatsapp"],
      property_category: [
        "apartment",
        "house",
        "villa",
        "plot",
        "office",
        "shop",
        "showroom",
        "warehouse",
        "land",
      ],
      property_purpose: ["sale", "rent"],
      property_status: [
        "DRAFT",
        "SUBMITTED",
        "UNDER_REVIEW",
        "CHANGES_REQUIRED",
        "REJECTED",
        "APPROVED",
        "PUBLISHED",
        "UNPUBLISHED",
        "EXPIRED",
        "ARCHIVED",
        "WITHDRAWN",
      ],
      user_role: [
        "visitor",
        "buyer_tenant",
        "owner",
        "agent_builder",
        "moderator",
        "admin",
      ],
      user_status: ["active", "suspended", "pending_verification"],
      visit_status: [
        "requested",
        "confirmed",
        "completed",
        "cancelled",
        "no_show",
      ],
    },
  },
} as const

