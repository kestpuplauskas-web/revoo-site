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
      admin_settings: {
        Row: {
          base_currency: Database["public"]["Enums"]["currency_code"]
          default_hourly_internal_cost: number
          id: string
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_currency?: Database["public"]["Enums"]["currency_code"]
          default_hourly_internal_cost?: number
          id?: string
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          base_currency?: Database["public"]["Enums"]["currency_code"]
          default_hourly_internal_cost?: number
          id?: string
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      campaign_recipients: {
        Row: {
          campaign_id: string
          client_id: string | null
          created_at: string
          email: string
          error: string | null
          id: string
          name: string | null
          provider_message_id: string | null
          sender_id: string | null
          sent_at: string | null
          status: string
          unsubscribe_token: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          client_id?: string | null
          created_at?: string
          email: string
          error?: string | null
          id?: string
          name?: string | null
          provider_message_id?: string | null
          sender_id?: string | null
          sent_at?: string | null
          status?: string
          unsubscribe_token?: string
        }
        Update: {
          campaign_id?: string
          client_id?: string | null
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          name?: string | null
          provider_message_id?: string | null
          sender_id?: string | null
          sent_at?: string | null
          status?: string
          unsubscribe_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_recipients_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_recipients_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "email_senders"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_runtime: {
        Row: {
          last_tick_at: string | null
          singleton: boolean
          tick_token: string
        }
        ComputedFields: never
        Insert: {
          last_tick_at?: string | null
          singleton?: boolean
          tick_token?: string
        }
        Update: {
          last_tick_at?: string | null
          singleton?: boolean
          tick_token?: string
        }
        Relationships: []
      }
      client_activities: {
        Row: {
          activity_type: Database["public"]["Enums"]["activity_type"] | null
          author_id: string | null
          body: string | null
          client_id: string
          created_at: string
          field: string | null
          id: string
          kind: Database["public"]["Enums"]["activity_kind"]
          new_value: string | null
          occurred_at: string
          old_value: string | null
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          activity_type?: Database["public"]["Enums"]["activity_type"] | null
          author_id?: string | null
          body?: string | null
          client_id: string
          created_at?: string
          field?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["activity_kind"]
          new_value?: string | null
          occurred_at?: string
          old_value?: string | null
          template_id?: string | null
        }
        Update: {
          activity_type?: Database["public"]["Enums"]["activity_type"] | null
          author_id?: string | null
          body?: string | null
          client_id?: string
          created_at?: string
          field?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["activity_kind"]
          new_value?: string | null
          occurred_at?: string
          old_value?: string | null
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_activities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_activities_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_template_stats"
            referencedColumns: ["template_id"]
          },
          {
            foreignKeyName: "client_activities_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      client_contracts: {
        Row: {
          client_id: string
          contract_end_date: string | null
          contract_start_date: string | null
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          id: string
          monthly_subscription: number | null
          next_payment_date: string | null
          setup_fee: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          id?: string
          monthly_subscription?: number | null
          next_payment_date?: string | null
          setup_fee?: number | null
          updated_at?: string
        }
        Update: {
          client_id?: string
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          id?: string
          monthly_subscription?: number | null
          next_payment_date?: string | null
          setup_fee?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          assigned_to: string | null
          building_area_sqm: number | null
          city: string | null
          company_name: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          created_by: string | null
          developer: string | null
          id: string
          name: string
          next_action: string | null
          next_action_date: string | null
          notes: string | null
          property_type: string | null
          source_lead_id: string | null
          status: Database["public"]["Enums"]["client_status"]
          units_count: number | null
          updated_at: string
          updated_by: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          building_area_sqm?: number | null
          city?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          developer?: string | null
          id?: string
          name: string
          next_action?: string | null
          next_action_date?: string | null
          notes?: string | null
          property_type?: string | null
          source_lead_id?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          units_count?: number | null
          updated_at?: string
          updated_by?: string | null
          website_url?: string | null
        }
        Update: {
          assigned_to?: string | null
          building_area_sqm?: number | null
          city?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          developer?: string | null
          id?: string
          name?: string
          next_action?: string | null
          next_action_date?: string | null
          notes?: string | null
          property_type?: string | null
          source_lead_id?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          units_count?: number | null
          updated_at?: string
          updated_by?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_source_lead_id_fkey"
            columns: ["source_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          body: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          daily_limit: number
          filters: NonNullable<Json>
          id: string
          interval_max_minutes: number | null
          name: string
          per_minute: number
          sent_day: string | null
          sent_today: number
          started_at: string | null
          status: string
          subject: string
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          daily_limit?: number
          filters?: NonNullable<Json>
          id?: string
          interval_max_minutes?: number | null
          name: string
          per_minute?: number
          sent_day?: string | null
          sent_today?: number
          started_at?: string | null
          status?: string
          subject: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          daily_limit?: number
          filters?: NonNullable<Json>
          id?: string
          interval_max_minutes?: number | null
          name?: string
          per_minute?: number
          sent_day?: string | null
          sent_today?: number
          started_at?: string | null
          status?: string
          subject?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_template_stats"
            referencedColumns: ["template_id"]
          },
          {
            foreignKeyName: "email_campaigns_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_senders: {
        Row: {
          created_at: string
          daily_limit: number
          email: string
          from_name: string
          id: string
          is_active: boolean
          next_send_at: string | null
          sent_day: string | null
          sent_today: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_limit?: number
          email: string
          from_name?: string
          id?: string
          is_active?: boolean
          next_send_at?: string | null
          sent_day?: string | null
          sent_today?: number
        }
        Update: {
          created_at?: string
          daily_limit?: number
          email?: string
          from_name?: string
          id?: string
          is_active?: boolean
          next_send_at?: string | null
          sent_day?: string | null
          sent_today?: number
        }
        Relationships: []
      }
      email_unsubscribes: {
        Row: {
          created_at: string
          email: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          reason?: string
        }
        Update: {
          created_at?: string
          email?: string
          reason?: string
        }
        Relationships: []
      }
      homepage_copy: {
        Row: {
          id: string
          lang: string
          path: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          lang: string
          path: string
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          id?: string
          lang?: string
          path?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          archived_at: string | null
          country: string | null
          created_at: string
          current_system: string | null
          email: string
          id: string
          lang: string
          name: string
          notes: string | null
          phone: string | null
          property_name: string
          property_type: string | null
          read_at: string | null
          source: string | null
          units: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          country?: string | null
          created_at?: string
          current_system?: string | null
          email: string
          id?: string
          lang?: string
          name: string
          notes?: string | null
          phone?: string | null
          property_name: string
          property_type?: string | null
          read_at?: string | null
          source?: string | null
          units?: string | null
          user_agent?: string | null
        }
        Update: {
          archived_at?: string | null
          country?: string | null
          created_at?: string
          current_system?: string | null
          email?: string
          id?: string
          lang?: string
          name?: string
          notes?: string | null
          phone?: string | null
          property_name?: string
          property_type?: string | null
          read_at?: string | null
          source?: string | null
          units?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          height: number
          id: string
          mime: string
          position: number
          poster_asset_id: string | null
          slot_key: string
          storage_path: string
          uploaded_at: string
          uploaded_by: string | null
          url: string
          width: number
        }
        ComputedFields: never
        Insert: {
          height: number
          id?: string
          mime: string
          position: number
          poster_asset_id?: string | null
          slot_key: string
          storage_path: string
          uploaded_at?: string
          uploaded_by?: string | null
          url: string
          width: number
        }
        Update: {
          height?: number
          id?: string
          mime?: string
          position?: number
          poster_asset_id?: string | null
          slot_key?: string
          storage_path?: string
          uploaded_at?: string
          uploaded_by?: string | null
          url?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "media_assets_poster_asset_id_fkey"
            columns: ["poster_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_assets_slot_key_fkey"
            columns: ["slot_key"]
            isOneToOne: false
            referencedRelation: "media_slots"
            referencedColumns: ["key"]
          },
        ]
      }
      media_slots: {
        Row: {
          key: string
          kind: string
          label: string
          max_width: number
          ratio_h: number
          ratio_w: number
          sort_order: number
          used_in: string
        }
        ComputedFields: never
        Insert: {
          key: string
          kind: string
          label: string
          max_width: number
          ratio_h: number
          ratio_w: number
          sort_order?: number
          used_in: string
        }
        Update: {
          key?: string
          kind?: string
          label?: string
          max_width?: number
          ratio_h?: number
          ratio_w?: number
          sort_order?: number
          used_in?: string
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          kind: Database["public"]["Enums"]["template_kind"]
          name: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind: Database["public"]["Enums"]["template_kind"]
          name: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: Database["public"]["Enums"]["template_kind"]
          name?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      page_views: {
        Row: {
          country: string | null
          created_at: string
          day: string
          device: string
          id: string
          is_bot: boolean
          path: string
          referrer_host: string | null
          source: string
          user_agent: string | null
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          day?: string
          device?: string
          id?: string
          is_bot?: boolean
          path: string
          referrer_host?: string | null
          source?: string
          user_agent?: string | null
          visitor_hash: string
        }
        Update: {
          country?: string | null
          created_at?: string
          day?: string
          device?: string
          id?: string
          is_bot?: boolean
          path?: string
          referrer_host?: string | null
          source?: string
          user_agent?: string | null
          visitor_hash?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          id: string
          invoice_number: string | null
          notes: string | null
          payment_date: string
          payment_type: Database["public"]["Enums"]["payment_type"]
          project_id: string | null
          status: Database["public"]["Enums"]["payment_status"]
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_id: string
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          id?: string
          invoice_number?: string | null
          notes?: string | null
          payment_date: string
          payment_type: Database["public"]["Enums"]["payment_type"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          id?: string
          invoice_number?: string | null
          notes?: string | null
          payment_date?: string
          payment_type?: Database["public"]["Enums"]["payment_type"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Relationships: [
          {
            foreignKeyName: "payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          blocks: NonNullable<Json>
          cover_alt: string | null
          cover_image: string | null
          created_at: string
          excerpt: string
          h1: string
          id: string
          lang: string
          meta_description: string
          meta_title: string
          published_at: string
          reading_time: number
          slug: string
          status: string
          title: string
          translation_group: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          cover_alt?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt: string
          h1: string
          id?: string
          lang: string
          meta_description: string
          meta_title: string
          published_at?: string
          reading_time?: number
          slug: string
          status?: string
          title: string
          translation_group?: string | null
          updated_at?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          cover_alt?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string
          h1?: string
          id?: string
          lang?: string
          meta_description?: string
          meta_title?: string
          published_at?: string
          reading_time?: number
          slug?: string
          status?: string
          title?: string
          translation_group?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pricing_settings: {
        Row: {
          created_at: string
          currency: string
          id: string
          max_monthly_price: number | null
          max_units: number
          min_monthly_price: number
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          max_monthly_price?: number | null
          max_units?: number
          min_monthly_price?: number
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          max_monthly_price?: number | null
          max_units?: number
          min_monthly_price?: number
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      pricing_tiers: {
        Row: {
          created_at: string
          id: string
          max_units: number
          min_units: number
          rental_kind: Database["public"]["Enums"]["rental_kind"]
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_units: number
          min_units: number
          rental_kind: Database["public"]["Enums"]["rental_kind"]
          unit_price: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          max_units?: number
          min_units?: number
          rental_kind?: Database["public"]["Enums"]["rental_kind"]
          unit_price?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          client_id: string
          created_at: string
          github_url: string | null
          id: string
          launch_date: string | null
          lovable_url: string | null
          notes: string | null
          project_name: string
          project_status: Database["public"]["Enums"]["project_status"]
          supabase_url: string | null
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          github_url?: string | null
          id?: string
          launch_date?: string | null
          lovable_url?: string | null
          notes?: string | null
          project_name: string
          project_status?: Database["public"]["Enums"]["project_status"]
          supabase_url?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          github_url?: string | null
          id?: string
          launch_date?: string | null
          lovable_url?: string | null
          notes?: string | null
          project_name?: string
          project_status?: Database["public"]["Enums"]["project_status"]
          supabase_url?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      scrape_contacts: {
        Row: {
          category: string | null
          check_method: string
          city: string | null
          company_name: string | null
          confidence: string
          contact_type: string
          country: string | null
          created_at: string
          domain: string | null
          email: string
          email_lower: string | null
          id: string
          imported_client_id: string | null
          job_id: string | null
          mx_status: string
          source_url: string | null
          syntax_ok: boolean
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          check_method?: string
          city?: string | null
          company_name?: string | null
          confidence?: string
          contact_type?: string
          country?: string | null
          created_at?: string
          domain?: string | null
          email: string
          email_lower?: never
          id?: string
          imported_client_id?: string | null
          job_id?: string | null
          mx_status?: string
          source_url?: string | null
          syntax_ok?: boolean
        }
        Update: {
          category?: string | null
          check_method?: string
          city?: string | null
          company_name?: string | null
          confidence?: string
          contact_type?: string
          country?: string | null
          created_at?: string
          domain?: string | null
          email?: string
          email_lower?: never
          id?: string
          imported_client_id?: string | null
          job_id?: string | null
          mx_status?: string
          source_url?: string | null
          syntax_ok?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "scrape_contacts_imported_client_id_fkey"
            columns: ["imported_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scrape_contacts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "scrape_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      scrape_job_logs: {
        Row: {
          created_at: string
          id: string
          job_id: string
          level: string
          message: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          level?: string
          message: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          level?: string
          message?: string
        }
        Relationships: [
          {
            foreignKeyName: "scrape_job_logs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "scrape_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      scrape_jobs: {
        Row: {
          category: string
          city: string | null
          contact_types: string[]
          countries: string[]
          created_at: string
          created_by: string | null
          discovered_count: number
          discovery: NonNullable<Json>
          duplicate_count: number
          finished_at: string | null
          found_count: number
          id: string
          last_activity_at: string | null
          max_pages: number
          name: string
          new_count: number
          phrases: string[]
          rejected_count: number
          rescan: boolean
          sites_done: number
          sites_failed: number
          start_urls: string[]
          started_at: string
          status: string
          status_reason: string | null
          target: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          city?: string | null
          contact_types?: string[]
          countries?: string[]
          created_at?: string
          created_by?: string | null
          discovered_count?: number
          discovery?: NonNullable<Json>
          duplicate_count?: number
          finished_at?: string | null
          found_count?: number
          id?: string
          last_activity_at?: string | null
          max_pages?: number
          name: string
          new_count?: number
          phrases?: string[]
          rejected_count?: number
          rescan?: boolean
          sites_done?: number
          sites_failed?: number
          start_urls?: string[]
          started_at?: string
          status?: string
          status_reason?: string | null
          target: number
        }
        Update: {
          category?: string
          city?: string | null
          contact_types?: string[]
          countries?: string[]
          created_at?: string
          created_by?: string | null
          discovered_count?: number
          discovery?: NonNullable<Json>
          duplicate_count?: number
          finished_at?: string | null
          found_count?: number
          id?: string
          last_activity_at?: string | null
          max_pages?: number
          name?: string
          new_count?: number
          phrases?: string[]
          rejected_count?: number
          rescan?: boolean
          sites_done?: number
          sites_failed?: number
          start_urls?: string[]
          started_at?: string
          status?: string
          status_reason?: string | null
          target?: number
        }
        Relationships: []
      }
      scrape_runtime: {
        Row: {
          singleton: boolean
          tick_token: string
        }
        ComputedFields: never
        Insert: {
          singleton?: boolean
          tick_token?: string
        }
        Update: {
          singleton?: boolean
          tick_token?: string
        }
        Relationships: []
      }
      scrape_sites: {
        Row: {
          attempts: number
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string
          domain: string
          emails_found: number
          error: string | null
          id: string
          job_id: string
          known_email: string | null
          locked_until: string | null
          next_attempt_at: string
          processed_at: string | null
          source: string
          status: string
          url: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          domain: string
          emails_found?: number
          error?: string | null
          id?: string
          job_id: string
          known_email?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          processed_at?: string | null
          source: string
          status?: string
          url: string
        }
        Update: {
          attempts?: number
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          domain?: string
          emails_found?: number
          error?: string | null
          id?: string
          job_id?: string
          known_email?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          processed_at?: string | null
          source?: string
          status?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "scrape_sites_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "scrape_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          category: Database["public"]["Enums"]["ticket_category"]
          client_id: string
          created_at: string
          description: string | null
          id: string
          internal_notes: string | null
          priority: Database["public"]["Enums"]["ticket_priority"]
          project_id: string | null
          resolved_at: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["ticket_category"]
          client_id: string
          created_at?: string
          description?: string | null
          id?: string
          internal_notes?: string | null
          priority?: Database["public"]["Enums"]["ticket_priority"]
          project_id?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          title: string
        }
        Update: {
          category?: Database["public"]["Enums"]["ticket_category"]
          client_id?: string
          created_at?: string
          description?: string | null
          id?: string
          internal_notes?: string | null
          priority?: Database["public"]["Enums"]["ticket_priority"]
          project_id?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          category: Database["public"]["Enums"]["time_category"]
          client_id: string
          created_at: string
          description: string | null
          duration_minutes: number
          entry_date: string
          hourly_internal_cost: number | null
          id: string
          project_id: string | null
          support_ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["time_category"]
          client_id: string
          created_at?: string
          description?: string | null
          duration_minutes: number
          entry_date: string
          hourly_internal_cost?: number | null
          id?: string
          project_id?: string | null
          support_ticket_id?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["time_category"]
          client_id?: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          entry_date?: string
          hourly_internal_cost?: number | null
          id?: string
          project_id?: string | null
          support_ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_support_ticket_id_fkey"
            columns: ["support_ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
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
      message_template_stats: {
        Row: {
          last_used_at: string | null
          template_id: string | null
          usage_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      analytics_summary: { Args: { _from: string; _to: string }; Returns: Json }
      campaigns_cron_ensure: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      scrape_add_contact: {
        Args: {
          _category: string
          _city: string
          _company: string
          _confidence: string
          _country: string
          _domain: string
          _email: string
          _job: string
          _mx: string
          _source: string
          _type: string
        }
        Returns: string
      }
      scrape_claim_sites: {
        Args: { _limit: number }
        Returns: {
          attempts: number
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string
          domain: string
          emails_found: number
          error: string | null
          id: string
          job_id: string
          known_email: string | null
          locked_until: string | null
          next_attempt_at: string
          processed_at: string | null
          source: string
          status: string
          url: string
        }[]
        SetofOptions: {
          from: "*"
          to: "scrape_sites"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      scrape_cron_ensure: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      activity_kind: "manual" | "system"
      activity_type:
        | "call"
        | "email"
        | "meeting"
        | "demo"
        | "proposal"
        | "note"
        | "task"
      app_role: "admin" | "developer"
      client_status:
        | "lead"
        | "negotiation"
        | "onboarding"
        | "active"
        | "paused"
        | "cancelled"
        | "contacted"
        | "awaiting_reply"
        | "replied"
        | "demo_scheduled"
        | "proposal_sent"
        | "won"
        | "lost"
        | "unsubscribed"
      currency_code: "EUR" | "USD" | "GBP" | "PLN" | "ISK" | "OTHER"
      payment_status: "pending" | "paid" | "overdue" | "cancelled"
      payment_type: "setup" | "subscription" | "additional" | "refund"
      project_status:
        | "planning"
        | "development"
        | "onboarding"
        | "active"
        | "paused"
        | "cancelled"
      rental_kind: "short_term" | "long_term"
      template_kind: "email" | "call"
      ticket_category:
        | "bug"
        | "question"
        | "feature_request"
        | "configuration"
        | "content"
        | "billing"
        | "technical"
        | "other"
      ticket_priority: "low" | "normal" | "high" | "urgent"
      ticket_status:
        | "new"
        | "in_progress"
        | "waiting_for_client"
        | "resolved"
        | "closed"
      time_category:
        | "support"
        | "development"
        | "onboarding"
        | "maintenance"
        | "meeting"
        | "other"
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
      activity_kind: ["manual", "system"],
      activity_type: [
        "call",
        "email",
        "meeting",
        "demo",
        "proposal",
        "note",
        "task",
      ],
      app_role: ["admin", "developer"],
      client_status: [
        "lead",
        "negotiation",
        "onboarding",
        "active",
        "paused",
        "cancelled",
        "contacted",
        "awaiting_reply",
        "replied",
        "demo_scheduled",
        "proposal_sent",
        "won",
        "lost",
        "unsubscribed",
      ],
      currency_code: ["EUR", "USD", "GBP", "PLN", "ISK", "OTHER"],
      payment_status: ["pending", "paid", "overdue", "cancelled"],
      payment_type: ["setup", "subscription", "additional", "refund"],
      project_status: [
        "planning",
        "development",
        "onboarding",
        "active",
        "paused",
        "cancelled",
      ],
      rental_kind: ["short_term", "long_term"],
      template_kind: ["email", "call"],
      ticket_category: [
        "bug",
        "question",
        "feature_request",
        "configuration",
        "content",
        "billing",
        "technical",
        "other",
      ],
      ticket_priority: ["low", "normal", "high", "urgent"],
      ticket_status: [
        "new",
        "in_progress",
        "waiting_for_client",
        "resolved",
        "closed",
      ],
      time_category: [
        "support",
        "development",
        "onboarding",
        "maintenance",
        "meeting",
        "other",
      ],
    },
  },
} as const
