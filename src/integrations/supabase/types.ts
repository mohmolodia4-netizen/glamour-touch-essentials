export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          facebook_url: string | null
          feature_config: NonNullable<Json>
          features: NonNullable<Json>
          google_sheet_webhook_url: string | null
          hero_button_text: string | null
          hero_image_url: string | null
          hero_subtitle: string | null
          hero_title: string | null
          id: number
          instagram_url: string | null
          logo_url: string | null
          meta_pixel_id: string | null
          phone: string | null
          primary_color: string | null
          site_name: string
          site_tagline: string | null
          telegram_bot_token: string | null
          telegram_chat_id: string | null
          tiktok_pixel_id: string | null
          tiktok_url: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          facebook_url?: string | null
          feature_config?: NonNullable<Json>
          features?: NonNullable<Json>
          google_sheet_webhook_url?: string | null
          hero_button_text?: string | null
          hero_image_url?: string | null
          hero_subtitle?: string | null
          hero_title?: string | null
          id?: number
          instagram_url?: string | null
          logo_url?: string | null
          meta_pixel_id?: string | null
          phone?: string | null
          primary_color?: string | null
          site_name?: string
          site_tagline?: string | null
          telegram_bot_token?: string | null
          telegram_chat_id?: string | null
          tiktok_pixel_id?: string | null
          tiktok_url?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          facebook_url?: string | null
          feature_config?: NonNullable<Json>
          features?: NonNullable<Json>
          google_sheet_webhook_url?: string | null
          hero_button_text?: string | null
          hero_image_url?: string | null
          hero_subtitle?: string | null
          hero_title?: string | null
          id?: number
          instagram_url?: string | null
          logo_url?: string | null
          meta_pixel_id?: string | null
          phone?: string | null
          primary_color?: string | null
          site_name?: string
          site_tagline?: string | null
          telegram_bot_token?: string | null
          telegram_chat_id?: string | null
          tiktok_pixel_id?: string | null
          tiktok_url?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          name: string
          slug: string
          sort_order: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          slug: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      communes: {
        Row: {
          commune_name: string
          id: number
          postal_code: string | null
          wilaya_code: number
          wilaya_name: string
        }
        ComputedFields: never
        Insert: {
          commune_name: string
          id?: number
          postal_code?: string | null
          wilaya_code: number
          wilaya_name: string
        }
        Update: {
          commune_name?: string
          id?: number
          postal_code?: string | null
          wilaya_code?: number
          wilaya_name?: string
        }
        Relationships: []
      }
      coupon_products: {
        Row: {
          coupon_id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          coupon_id: string
          product_id: string
        }
        Update: {
          coupon_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coupon_products_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupon_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          active: boolean
          code: string
          created_at: string
          expires_at: string | null
          id: string
          max_uses: number | null
          min_order: number
          starts_at: string | null
          type: string
          updated_at: string
          used_count: number
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          min_order?: number
          starts_at?: string | null
          type?: string
          updated_at?: string
          used_count?: number
          value: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          min_order?: number
          starts_at?: string | null
          type?: string
          updated_at?: string
          used_count?: number
          value?: number
        }
        Relationships: []
      }
      cross_sell_products: {
        Row: {
          created_at: string
          id: string
          product_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "cross_sell_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          color_name: string | null
          created_at: string
          id: string
          order_id: string
          product_id: string | null
          product_name: string | null
          quantity: number
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          color_name?: string | null
          created_at?: string
          id?: string
          order_id: string
          product_id?: string | null
          product_name?: string | null
          quantity?: number
          unit_price?: number | null
        }
        Update: {
          color_name?: string | null
          created_at?: string
          id?: string
          order_id?: string
          product_id?: string | null
          product_name?: string | null
          quantity?: number
          unit_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          adresse: string | null
          commune: string
          coupon_code: string | null
          created_at: string
          delivery_type: string
          desk_code: string | null
          discount_amount: number
          full_name: string
          id: string
          phone: string
          product_id: string | null
          product_name: string
          product_price: number
          quantity: number
          sheet_sent_at: string | null
          shipping_fee: number
          status: string
          total: number
          updated_at: string
          wilaya_id: number
          wilaya_name: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          commune: string
          coupon_code?: string | null
          created_at?: string
          delivery_type: string
          desk_code?: string | null
          discount_amount?: number
          full_name: string
          id?: string
          phone: string
          product_id?: string | null
          product_name: string
          product_price: number
          quantity?: number
          sheet_sent_at?: string | null
          shipping_fee: number
          status?: string
          total: number
          updated_at?: string
          wilaya_id: number
          wilaya_name: string
        }
        Update: {
          adresse?: string | null
          commune?: string
          coupon_code?: string | null
          created_at?: string
          delivery_type?: string
          desk_code?: string | null
          discount_amount?: number
          full_name?: string
          id?: string
          phone?: string
          product_id?: string | null
          product_name?: string
          product_price?: number
          quantity?: number
          sheet_sent_at?: string | null
          shipping_fee?: number
          status?: string
          total?: number
          updated_at?: string
          wilaya_id?: number
          wilaya_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          color_hex: string
          color_name: string
          created_at: string
          id: string
          image_url: string | null
          is_default: boolean
          product_id: string
          sort_order: number
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color_hex?: string
          color_name: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_default?: boolean
          product_id: string
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          color_hex?: string
          color_name?: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_default?: boolean
          product_id?: string
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          featured: boolean
          id: string
          image_url: string | null
          image_urls: string[]
          name: string
          old_price: number | null
          price: number
          qty_discount_min: number | null
          qty_discount_percent: number | null
          status: string
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          image_urls?: string[]
          name: string
          old_price?: number | null
          price: number
          qty_discount_min?: number | null
          qty_discount_percent?: number | null
          status?: string
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          image_urls?: string[]
          name?: string
          old_price?: number | null
          price?: number
          qty_discount_min?: number | null
          qty_discount_percent?: number | null
          status?: string
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_rates: {
        Row: {
          active: boolean
          domicile_fee: number
          stopdesk_fee: number
          wilaya_code: number
          wilaya_name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          domicile_fee: number
          stopdesk_fee: number
          wilaya_code: number
          wilaya_name: string
        }
        Update: {
          active?: boolean
          domicile_fee?: number
          stopdesk_fee?: number
          wilaya_code?: number
          wilaya_name?: string
        }
        Relationships: []
      }
      stopdesks: {
        Row: {
          active: boolean
          address: string
          commune_name: string
          desk_code: string | null
          desk_name: string
          id: number
          wilaya_code: number
          wilaya_name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address: string
          commune_name: string
          desk_code?: string | null
          desk_name: string
          id?: number
          wilaya_code: number
          wilaya_name: string
        }
        Update: {
          active?: boolean
          address?: string
          commune_name?: string
          desk_code?: string | null
          desk_name?: string
          id?: number
          wilaya_code?: number
          wilaya_name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_dashboard_stats: {
        Args: { _end: string; _start: string; _tz?: string }
        Returns: Json
      }
      claim_first_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      coupon_apply: {
        Args: { _code: string; _consume: boolean; _subtotal: number }
        Returns: {
          code: string
          discount: number
          error: string
        }[]
      }
      coupon_apply_items: {
        Args: { _code: string; _consume: boolean; _items: Json }
        Returns: {
          code: string
          discount: number
          error: string
          products: string[]
        }[]
      }
      discounted_unit: {
        Args: { _min: number; _pct: number; _price: number; _qty: number }
        Returns: number
      }
      free_shipping_threshold: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_public_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          facebook_url: string
          feature_config: Json
          features: Json
          hero_button_text: string
          hero_image_url: string
          hero_subtitle: string
          hero_title: string
          instagram_url: string
          logo_url: string
          meta_pixel_id: string
          phone: string
          primary_color: string
          site_name: string
          site_tagline: string
          tiktok_pixel_id: string
          tiktok_url: string
          whatsapp: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      normalize_dz_phone: { Args: { _input: string }; Returns: string }
      place_cart_order:
        | {
            Args: {
              _adresse: string
              _commune: string
              _delivery_type: string
              _desk_code: string
              _full_name: string
              _items: Json
              _phone: string
              _wilaya_code: number
            }
            Returns: string
          }
        | {
            Args: {
              _adresse: string
              _commune: string
              _coupon_code: string
              _delivery_type: string
              _desk_code: string
              _full_name: string
              _items: Json
              _phone: string
              _wilaya_code: number
            }
            Returns: string
          }
      place_order:
        | {
            Args: {
              _adresse: string
              _commune: string
              _delivery_type: string
              _full_name: string
              _phone: string
              _product_id: string
              _quantity: number
              _wilaya_code: number
            }
            Returns: string
          }
        | {
            Args: {
              _adresse: string
              _commune: string
              _delivery_type: string
              _desk_code: string
              _full_name: string
              _phone: string
              _product_id: string
              _quantity: number
              _wilaya_code: number
            }
            Returns: string
          }
      place_order_items:
        | {
            Args: {
              _adresse: string
              _commune: string
              _delivery_type: string
              _desk_code: string
              _full_name: string
              _items: Json
              _phone: string
              _product_id: string
              _wilaya_code: number
            }
            Returns: string
          }
        | {
            Args: {
              _adresse: string
              _commune: string
              _coupon_code: string
              _delivery_type: string
              _desk_code: string
              _full_name: string
              _items: Json
              _phone: string
              _product_id: string
              _wilaya_code: number
            }
            Returns: string
          }
      qty_discount_on: { Args: Record<PropertyKey, never>; Returns: boolean }
      validate_coupon:
        | { Args: { _code: string; _subtotal: number }; Returns: Json }
        | {
            Args: { _code: string; _items: Json; _subtotal: number }
            Returns: Json
          }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
