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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      academy_certificates: {
        Row: {
          code: string
          created_at: string
          holder_name: string
          id: string
          issued_at: string
          language: string
          purchase_id: string
          score: number
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          holder_name: string
          id?: string
          issued_at?: string
          language: string
          purchase_id: string
          score: number
          slug: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          holder_name?: string
          id?: string
          issued_at?: string
          language?: string
          purchase_id?: string
          score?: number
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_certificates_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "academy_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_products: {
        Row: {
          audience: string
          contents: string[]
          created_at: string
          description: string[]
          format_label: string
          id: string
          price_cents: number | null
          published: boolean
          slug: string
          sort_order: number
          status: string
          status_label: string
          stripe_price_id: string | null
          summary: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          contents?: string[]
          created_at?: string
          description?: string[]
          format_label?: string
          id?: string
          price_cents?: number | null
          published?: boolean
          slug: string
          sort_order?: number
          status?: string
          status_label?: string
          stripe_price_id?: string | null
          summary?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          contents?: string[]
          created_at?: string
          description?: string[]
          format_label?: string
          id?: string
          price_cents?: number | null
          published?: boolean
          slug?: string
          sort_order?: number
          status?: string
          status_label?: string
          stripe_price_id?: string | null
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      academy_purchases: {
        Row: {
          created_at: string
          downloads: number
          email: string | null
          expires_at: string
          id: string
          max_downloads: number
          slug: string
          stripe_session_id: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          downloads?: number
          email?: string | null
          expires_at?: string
          id?: string
          max_downloads?: number
          slug: string
          stripe_session_id: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          downloads?: number
          email?: string | null
          expires_at?: string
          id?: string
          max_downloads?: number
          slug?: string
          stripe_session_id?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      accounting_partners: {
        Row: {
          company_name: string
          created_at: string
          id: string
          monthly_price: number
          rating: number
          reviews_count: number
          specialty: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          created_at?: string
          id?: string
          monthly_price: number
          rating?: number
          reviews_count?: number
          specialty?: string
        }
        Update: {
          company_name?: string
          created_at?: string
          id?: string
          monthly_price?: number
          rating?: number
          reviews_count?: number
          specialty?: string
        }
        Relationships: []
      }
      admin_logs: {
        Row: {
          action: string
          admin_user_id: string
          created_at: string
          details: Json | null
          id: string
          target_id: string | null
          target_table: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_user_id: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_table?: string | null
        }
        Update: {
          action?: string
          admin_user_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_table?: string | null
        }
        Relationships: []
      }
      ambassador_applications: {
        Row: {
          conversions: number
          coupon_code: string | null
          created_at: string
          email: string
          free_months_earned: number
          id: string
          motivation: string | null
          name: string
          phone: string | null
          social_media: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversions?: number
          coupon_code?: string | null
          created_at?: string
          email: string
          free_months_earned?: number
          id?: string
          motivation?: string | null
          name: string
          phone?: string | null
          social_media?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          conversions?: number
          coupon_code?: string | null
          created_at?: string
          email?: string
          free_months_earned?: number
          id?: string
          motivation?: string | null
          name?: string
          phone?: string | null
          social_media?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ambassador_waitlist: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          appointment_type: string
          created_at: string
          date: string
          id: string
          notes: string | null
          patient_id: string | null
          patient_name: string
          professional_id: string | null
          receipt_url: string | null
          status: string
          time: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_type?: string
          created_at?: string
          date: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name: string
          professional_id?: string | null
          receipt_url?: string | null
          status?: string
          time: string
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_type?: string
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name?: string
          professional_id?: string | null
          receipt_url?: string | null
          status?: string
          time?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
        ]
      }
      auth_rate_limits: {
        Row: {
          action: string
          attempts: number
          created_at: string
          id: string
          key_type: string
          key_value: string
          last_attempt: string
          locked_until: string | null
          updated_at: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          action: string
          attempts?: number
          created_at?: string
          id?: string
          key_type: string
          key_value: string
          last_attempt?: string
          locked_until?: string | null
          updated_at?: string
          window_start?: string
        }
        Update: {
          action?: string
          attempts?: number
          created_at?: string
          id?: string
          key_type?: string
          key_value?: string
          last_attempt?: string
          locked_until?: string | null
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      b2b_prospects: {
        Row: {
          assigned_to: string | null
          city: string | null
          cnpj: string | null
          company_name: string
          contact_name: string
          created_at: string
          email: string | null
          id: string
          next_action_date: string | null
          notes: string | null
          partner_type: string
          phone: string | null
          pipeline_stage: string
          state: string | null
          updated_at: string
          whatsapp_link: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          city?: string | null
          cnpj?: string | null
          company_name: string
          contact_name: string
          created_at?: string
          email?: string | null
          id?: string
          next_action_date?: string | null
          notes?: string | null
          partner_type?: string
          phone?: string | null
          pipeline_stage?: string
          state?: string | null
          updated_at?: string
          whatsapp_link?: string | null
        }
        Update: {
          assigned_to?: string | null
          city?: string | null
          cnpj?: string | null
          company_name?: string
          contact_name?: string
          created_at?: string
          email?: string | null
          id?: string
          next_action_date?: string | null
          notes?: string | null
          partner_type?: string
          phone?: string | null
          pipeline_stage?: string
          state?: string | null
          updated_at?: string
          whatsapp_link?: string | null
        }
        Relationships: []
      }
      blog_article_tags: {
        Row: {
          article_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          tag_id: string
        }
        Update: {
          article_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_article_tags_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "blog_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_article_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "blog_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_article_translations: {
        Row: {
          article_id: string
          canonical_url: string | null
          content_html: string | null
          content_markdown: string | null
          excerpt: string | null
          focus_keyword: string | null
          id: string
          language: string
          meta_description: string | null
          meta_title: string | null
          og_description: string | null
          og_image_url: string | null
          og_title: string | null
          subtitle: string | null
          title: string
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          canonical_url?: string | null
          content_html?: string | null
          content_markdown?: string | null
          excerpt?: string | null
          focus_keyword?: string | null
          id?: string
          language: string
          meta_description?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image_url?: string | null
          og_title?: string | null
          subtitle?: string | null
          title: string
          word_count?: number | null
        }
        Update: {
          article_id?: string
          canonical_url?: string | null
          content_html?: string | null
          content_markdown?: string | null
          excerpt?: string | null
          focus_keyword?: string | null
          id?: string
          language?: string
          meta_description?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image_url?: string | null
          og_title?: string | null
          subtitle?: string | null
          title?: string
          word_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_article_translations_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "blog_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_articles: {
        Row: {
          author_id: string | null
          category_id: string | null
          created_at: string
          featured_image_alt_en: string | null
          featured_image_url: string | null
          id: string
          is_featured: boolean
          publication_id: string
          published_at: string | null
          read_time_minutes: number | null
          slug: string
          status: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category_id?: string | null
          created_at?: string
          featured_image_alt_en?: string | null
          featured_image_url?: string | null
          id?: string
          is_featured?: boolean
          publication_id: string
          published_at?: string | null
          read_time_minutes?: number | null
          slug: string
          status?: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          author_id?: string | null
          category_id?: string | null
          created_at?: string
          featured_image_alt_en?: string | null
          featured_image_url?: string | null
          id?: string
          is_featured?: boolean
          publication_id?: string
          published_at?: string | null
          read_time_minutes?: number | null
          slug?: string
          status?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "blog_articles_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "blog_authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "blog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_articles_publication_id_fkey"
            columns: ["publication_id"]
            isOneToOne: false
            referencedRelation: "blog_publications"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_authors: {
        Row: {
          avatar_url: string | null
          bio_en: string | null
          bio_es: string | null
          bio_pt: string | null
          created_at: string
          id: string
          is_active: boolean
          linkedin_url: string | null
          name: string
          role: string | null
          slug: string
          twitter_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio_en?: string | null
          bio_es?: string | null
          bio_pt?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          linkedin_url?: string | null
          name: string
          role?: string | null
          slug: string
          twitter_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio_en?: string | null
          bio_es?: string | null
          bio_pt?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          linkedin_url?: string | null
          name?: string
          role?: string | null
          slug?: string
          twitter_url?: string | null
        }
        Relationships: []
      }
      blog_categories: {
        Row: {
          description_en: string | null
          description_es: string | null
          description_pt: string | null
          display_order: number
          id: string
          is_active: boolean
          name_en: string
          name_es: string | null
          name_pt: string | null
          publication_id: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          description_en?: string | null
          description_es?: string | null
          description_pt?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name_en: string
          name_es?: string | null
          name_pt?: string | null
          publication_id: string
          slug: string
        }
        Update: {
          description_en?: string | null
          description_es?: string | null
          description_pt?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name_en?: string
          name_es?: string | null
          name_pt?: string | null
          publication_id?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_categories_publication_id_fkey"
            columns: ["publication_id"]
            isOneToOne: false
            referencedRelation: "blog_publications"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_publications: {
        Row: {
          accent_color: string | null
          created_at: string
          default_language: string
          description_en: string | null
          description_es: string | null
          description_pt: string | null
          id: string
          name_en: string
          name_es: string | null
          name_pt: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          created_at?: string
          default_language?: string
          description_en?: string | null
          description_es?: string | null
          description_pt?: string | null
          id?: string
          name_en: string
          name_es?: string | null
          name_pt: string
          slug: string
        }
        Update: {
          accent_color?: string | null
          created_at?: string
          default_language?: string
          description_en?: string | null
          description_es?: string | null
          description_pt?: string | null
          id?: string
          name_en?: string
          name_es?: string | null
          name_pt?: string
          slug?: string
        }
        Relationships: []
      }
      blog_tags: {
        Row: {
          id: string
          name_en: string
          name_es: string | null
          name_pt: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name_en: string
          name_es?: string | null
          name_pt?: string | null
          slug: string
        }
        Update: {
          id?: string
          name_en?: string
          name_es?: string | null
          name_pt?: string | null
          slug?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          sender: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          sender?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          sender?: string
          user_id?: string
        }
        Relationships: []
      }
      cnpj_requests: {
        Row: {
          city: string
          cpf: string
          created_at: string
          documents: string | null
          id: string
          name: string
          profession: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          cpf: string
          created_at?: string
          documents?: string | null
          id?: string
          name: string
          profession: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string
          cpf?: string
          created_at?: string
          documents?: string | null
          id?: string
          name?: string
          profession?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      consultation_payments: {
        Row: {
          appointment_date: string
          appointment_time: string
          created_at: string
          doctor_id: string
          gross_amount: number
          id: string
          net_amount: number
          notes: string | null
          patient_email: string | null
          patient_name: string
          patient_phone: string | null
          payment_method: string
          platform_fee: number
          status: string
          stripe_checkout_session_id: string | null
          stripe_payment_intent_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          appointment_time: string
          created_at?: string
          doctor_id: string
          gross_amount: number
          id?: string
          net_amount: number
          notes?: string | null
          patient_email?: string | null
          patient_name: string
          patient_phone?: string | null
          payment_method?: string
          platform_fee: number
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          created_at?: string
          doctor_id?: string
          gross_amount?: number
          id?: string
          net_amount?: number
          notes?: string | null
          patient_email?: string | null
          patient_name?: string
          patient_phone?: string | null
          payment_method?: string
          platform_fee?: number
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      demo_usage_counters: {
        Row: {
          appointments_created: number
          created_at: string
          guest_id: string | null
          id: string
          last_synced_at: string
          patients_created: number
          telehealth_attempts: number
          telehealth_views: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          appointments_created?: number
          created_at?: string
          guest_id?: string | null
          id?: string
          last_synced_at?: string
          patients_created?: number
          telehealth_attempts?: number
          telehealth_views?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          appointments_created?: number
          created_at?: string
          guest_id?: string | null
          id?: string
          last_synced_at?: string
          patients_created?: number
          telehealth_attempts?: number
          telehealth_views?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      diagnosticos: {
        Row: {
          aceita_dicas: boolean
          converteu_para_trial: boolean
          created_at: string
          email: string
          especialidade: string
          faturamento: string
          id: string
          nome: string
          regime_atual: string
          resultado_gerado: NonNullable<Json>
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          aceita_dicas?: boolean
          converteu_para_trial?: boolean
          created_at?: string
          email: string
          especialidade: string
          faturamento: string
          id?: string
          nome: string
          regime_atual: string
          resultado_gerado?: NonNullable<Json>
          whatsapp: string
        }
        Update: {
          aceita_dicas?: boolean
          converteu_para_trial?: boolean
          created_at?: string
          email?: string
          especialidade?: string
          faturamento?: string
          id?: string
          nome?: string
          regime_atual?: string
          resultado_gerado?: NonNullable<Json>
          whatsapp?: string
        }
        Relationships: []
      }
      digital_documents: {
        Row: {
          council_number: string | null
          council_state: string | null
          created_at: string
          document_type: string
          file_path: string | null
          hash_code: string
          id: string
          metadata: Json | null
          patient_id: string | null
          patient_name: string
          professional_name: string
          professional_type: string
          signed_icp: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          council_number?: string | null
          council_state?: string | null
          created_at?: string
          document_type?: string
          file_path?: string | null
          hash_code: string
          id?: string
          metadata?: Json | null
          patient_id?: string | null
          patient_name: string
          professional_name: string
          professional_type?: string
          signed_icp?: boolean
          user_id: string
        }
        Update: {
          council_number?: string | null
          council_state?: string | null
          created_at?: string
          document_type?: string
          file_path?: string | null
          hash_code?: string
          id?: string
          metadata?: Json | null
          patient_id?: string | null
          patient_name?: string
          professional_name?: string
          professional_type?: string
          signed_icp?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_documents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_requests: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          lab_name: string
          notes: string | null
          preferred_date: string
          preferred_time: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_type: string
          id?: string
          lab_name: string
          notes?: string | null
          preferred_date: string
          preferred_time?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          exam_type?: string
          id?: string
          lab_name?: string
          notes?: string | null
          preferred_date?: string
          preferred_time?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      financial_diagnostics: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      financial_transactions: {
        Row: {
          amount: number
          category: string
          created_at: string
          date: string
          description: string
          id: string
          pro_appointment_id: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          date?: string
          description: string
          id?: string
          pro_appointment_id?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          description?: string
          id?: string
          pro_appointment_id?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_transactions_pro_appointment_id_fkey"
            columns: ["pro_appointment_id"]
            isOneToOne: false
            referencedRelation: "pro_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          address_city: string | null
          address_complement: string | null
          address_neighborhood: string | null
          address_number: string | null
          address_state: string | null
          address_street: string | null
          address_zip: string | null
          amount: number
          cpf_cnpj: string | null
          created_at: string
          date: string
          id: string
          iss_rate: number | null
          patient_name: string
          payment_method: string
          service: string
          service_code: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address_city?: string | null
          address_complement?: string | null
          address_neighborhood?: string | null
          address_number?: string | null
          address_state?: string | null
          address_street?: string | null
          address_zip?: string | null
          amount: number
          cpf_cnpj?: string | null
          created_at?: string
          date?: string
          id?: string
          iss_rate?: number | null
          patient_name: string
          payment_method?: string
          service: string
          service_code?: string | null
          status?: string
          user_id: string
        }
        Update: {
          address_city?: string | null
          address_complement?: string | null
          address_neighborhood?: string | null
          address_number?: string | null
          address_state?: string | null
          address_street?: string | null
          address_zip?: string | null
          amount?: number
          cpf_cnpj?: string | null
          created_at?: string
          date?: string
          id?: string
          iss_rate?: number | null
          patient_name?: string
          payment_method?: string
          service?: string
          service_code?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      kite_booking_events: {
        Row: {
          actor_id: string | null
          booking_id: string
          created_at: string
          event_type: string
          from_status: string | null
          id: string
          note: string | null
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          booking_id: string
          created_at?: string
          event_type: string
          from_status?: string | null
          id?: string
          note?: string | null
          to_status?: string | null
        }
        Update: {
          actor_id?: string | null
          booking_id?: string
          created_at?: string
          event_type?: string
          from_status?: string | null
          id?: string
          note?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kite_booking_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "kite_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      kite_bookings: {
        Row: {
          amount_paid: number
          created_at: string
          email: string
          id: string
          notes: string | null
          patient_name: string
          pousada_ref: string | null
          preferred_date: string | null
          procedure: string
          remaining_balance: number
          status: string
          stripe_session_id: string | null
          time_preference: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          created_at?: string
          email: string
          id?: string
          notes?: string | null
          patient_name: string
          pousada_ref?: string | null
          preferred_date?: string | null
          procedure: string
          remaining_balance?: number
          status?: string
          stripe_session_id?: string | null
          time_preference?: string | null
          type: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          email?: string
          id?: string
          notes?: string | null
          patient_name?: string
          pousada_ref?: string | null
          preferred_date?: string | null
          procedure?: string
          remaining_balance?: number
          status?: string
          stripe_session_id?: string | null
          time_preference?: string | null
          type?: string
        }
        Relationships: []
      }
      lawyers: {
        Row: {
          consultation_price: number
          created_at: string
          id: string
          name: string
          rating: number
          reviews_count: number
          specialty: string
        }
        ComputedFields: never
        Insert: {
          consultation_price: number
          created_at?: string
          id?: string
          name: string
          rating?: number
          reviews_count?: number
          specialty: string
        }
        Update: {
          consultation_price?: number
          created_at?: string
          id?: string
          name?: string
          rating?: number
          reviews_count?: number
          specialty?: string
        }
        Relationships: []
      }
      leads_b2b: {
        Row: {
          cidade: string
          cnpj: string | null
          created_at: string
          email: string
          estado: string | null
          id: string
          nome_empresa: string
          nome_responsavel: string
          quantidade_unidades: string
          status: string
          tipo: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          cidade: string
          cnpj?: string | null
          created_at?: string
          email: string
          estado?: string | null
          id?: string
          nome_empresa: string
          nome_responsavel: string
          quantidade_unidades?: string
          status?: string
          tipo?: string
          updated_at?: string
          whatsapp: string
        }
        Update: {
          cidade?: string
          cnpj?: string | null
          created_at?: string
          email?: string
          estado?: string | null
          id?: string
          nome_empresa?: string
          nome_responsavel?: string
          quantidade_unidades?: string
          status?: string
          tipo?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      leads_demo: {
        Row: {
          created_at: string
          dor_principal: string
          email: string
          id: string
          lgpd_consent: boolean
          lgpd_consent_at: string | null
          nome: string
          status: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dor_principal: string
          email: string
          id?: string
          lgpd_consent?: boolean
          lgpd_consent_at?: string | null
          nome: string
          status?: string
          whatsapp: string
        }
        Update: {
          created_at?: string
          dor_principal?: string
          email?: string
          id?: string
          lgpd_consent?: boolean
          lgpd_consent_at?: string | null
          nome?: string
          status?: string
          whatsapp?: string
        }
        Relationships: []
      }
      legal_consultations: {
        Row: {
          created_at: string
          date: string
          id: string
          lawyer_id: string
          notes: string | null
          status: string
          time: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          lawyer_id: string
          notes?: string | null
          status?: string
          time: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          lawyer_id?: string
          notes?: string | null
          status?: string
          time?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "legal_consultations_lawyer_id_fkey"
            columns: ["lawyer_id"]
            isOneToOne: false
            referencedRelation: "lawyers"
            referencedColumns: ["id"]
          },
        ]
      }
      lgpd_subject_requests: {
        Row: {
          created_at: string
          export_data: Json | null
          fulfilled_at: string | null
          fulfilled_by: string | null
          id: string
          notes: string | null
          request_type: string
          requester_user_id: string | null
          status: string
          subject_email: string | null
          subject_name: string | null
          subject_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          export_data?: Json | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          notes?: string | null
          request_type: string
          requester_user_id?: string | null
          status?: string
          subject_email?: string | null
          subject_name?: string | null
          subject_user_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          export_data?: Json | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          notes?: string | null
          request_type?: string
          requester_user_id?: string | null
          status?: string
          subject_email?: string | null
          subject_name?: string | null
          subject_user_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      local_partners: {
        Row: {
          active: boolean
          category: string
          city: string | null
          created_at: string
          description: string | null
          description_en: string | null
          description_es: string | null
          featured: boolean
          id: string
          image_url: string | null
          instagram: string | null
          is_published: boolean
          languages: string[]
          location: string | null
          name: string
          owner_user_id: string | null
          profession: string | null
          registration_number: string | null
          sort_order: number
          subcategory: string | null
          updated_at: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          city?: string | null
          created_at?: string
          description?: string | null
          description_en?: string | null
          description_es?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          instagram?: string | null
          is_published?: boolean
          languages?: string[]
          location?: string | null
          name: string
          owner_user_id?: string | null
          profession?: string | null
          registration_number?: string | null
          sort_order?: number
          subcategory?: string | null
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          active?: boolean
          category?: string
          city?: string | null
          created_at?: string
          description?: string | null
          description_en?: string | null
          description_es?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          instagram?: string | null
          is_published?: boolean
          languages?: string[]
          location?: string | null
          name?: string
          owner_user_id?: string | null
          profession?: string | null
          registration_number?: string | null
          sort_order?: number
          subcategory?: string | null
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      medical_records: {
        Row: {
          allergies: string | null
          certificate: string | null
          chief_complaint: string | null
          consultation_date: string
          created_at: string
          current_medications: string | null
          diagnosis: string | null
          family_history: string | null
          follow_up_notes: string | null
          history_present_illness: string | null
          icd_code: string | null
          id: string
          past_medical_history: string | null
          patient_id: string | null
          patient_name: string
          physical_exam: string | null
          prescription: string | null
          social_history: string | null
          teleconsultation_id: string | null
          treatment_plan: string | null
          updated_at: string
          user_id: string
          vital_signs: Json | null
        }
        ComputedFields: never
        Insert: {
          allergies?: string | null
          certificate?: string | null
          chief_complaint?: string | null
          consultation_date?: string
          created_at?: string
          current_medications?: string | null
          diagnosis?: string | null
          family_history?: string | null
          follow_up_notes?: string | null
          history_present_illness?: string | null
          icd_code?: string | null
          id?: string
          past_medical_history?: string | null
          patient_id?: string | null
          patient_name: string
          physical_exam?: string | null
          prescription?: string | null
          social_history?: string | null
          teleconsultation_id?: string | null
          treatment_plan?: string | null
          updated_at?: string
          user_id: string
          vital_signs?: Json | null
        }
        Update: {
          allergies?: string | null
          certificate?: string | null
          chief_complaint?: string | null
          consultation_date?: string
          created_at?: string
          current_medications?: string | null
          diagnosis?: string | null
          family_history?: string | null
          follow_up_notes?: string | null
          history_present_illness?: string | null
          icd_code?: string | null
          id?: string
          past_medical_history?: string | null
          patient_id?: string | null
          patient_name?: string
          physical_exam?: string | null
          prescription?: string | null
          social_history?: string | null
          teleconsultation_id?: string | null
          treatment_plan?: string | null
          updated_at?: string
          user_id?: string
          vital_signs?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "medical_records_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_records_teleconsultation_id_fkey"
            columns: ["teleconsultation_id"]
            isOneToOne: false
            referencedRelation: "teleconsultations"
            referencedColumns: ["id"]
          },
        ]
      }
      mentorship_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          professional_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          professional_id: string
          role: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          professional_id?: string
          role?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          language: string | null
          preferred_publication: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          language?: string | null
          preferred_publication?: string | null
          source?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          language?: string | null
          preferred_publication?: string | null
          source?: string | null
        }
        Relationships: []
      }
      partner_hires: {
        Row: {
          created_at: string
          id: string
          partner_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          partner_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_hires_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "accounting_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_interests: {
        Row: {
          city: string
          cnpj: string | null
          company_name: string
          contact_name: string
          created_at: string
          email: string
          id: string
          partner_type: string
          phone: string | null
          plan_interest: string | null
        }
        ComputedFields: never
        Insert: {
          city: string
          cnpj?: string | null
          company_name: string
          contact_name: string
          created_at?: string
          email: string
          id?: string
          partner_type?: string
          phone?: string | null
          plan_interest?: string | null
        }
        Update: {
          city?: string
          cnpj?: string | null
          company_name?: string
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          partner_type?: string
          phone?: string | null
          plan_interest?: string | null
        }
        Relationships: []
      }
      partners: {
        Row: {
          commission_percent: number
          contact_email: string
          contact_name: string
          created_at: string
          discount_percent: number
          id: string
          name: string
          slug: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commission_percent?: number
          contact_email: string
          contact_name: string
          created_at?: string
          discount_percent?: number
          id?: string
          name: string
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          commission_percent?: number
          contact_email?: string
          contact_name?: string
          created_at?: string
          discount_percent?: number
          id?: string
          name?: string
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      patient_consents: {
        Row: {
          content: string
          council: string | null
          created_at: string
          id: string
          patient_cpf: string | null
          patient_id: string
          patient_name: string
          procedure_name: string
          professional_name: string
          signature_data: string
          signed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          council?: string | null
          created_at?: string
          id?: string
          patient_cpf?: string | null
          patient_id: string
          patient_name: string
          procedure_name: string
          professional_name: string
          signature_data: string
          signed_at?: string
          user_id: string
        }
        Update: {
          content?: string
          council?: string | null
          created_at?: string
          id?: string
          patient_cpf?: string | null
          patient_id?: string
          patient_name?: string
          procedure_name?: string
          professional_name?: string
          signature_data?: string
          signed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_consents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_documents: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_type: string
          id: string
          patient_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_type?: string
          id?: string
          patient_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_type?: string
          id?: string
          patient_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_documents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          birth_date: string | null
          city: string | null
          cpf: string | null
          created_at: string
          email: string | null
          id: string
          initial_anamnesis: string | null
          medical_history: string | null
          name: string
          notes: string | null
          phone: string | null
          preferred_language: string | null
          procedure_performed: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          initial_anamnesis?: string | null
          medical_history?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          preferred_language?: string | null
          procedure_performed?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          birth_date?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          initial_anamnesis?: string | null
          medical_history?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          preferred_language?: string | null
          procedure_performed?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pii_access_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          id: string
          ip_address: string | null
          metadata: NonNullable<Json>
          patient_id: string | null
          patient_name: string | null
          prev_hash: string | null
          reason: string | null
          resource_id: string | null
          resource_table: string
          row_hash: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          patient_id?: string | null
          patient_name?: string | null
          prev_hash?: string | null
          reason?: string | null
          resource_id?: string | null
          resource_table: string
          row_hash?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          patient_id?: string | null
          patient_name?: string | null
          prev_hash?: string | null
          reason?: string | null
          resource_id?: string | null
          resource_table?: string
          row_hash?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      premium_block_attempts: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          module: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          module: string
          reason?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          module?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      premium_route_blocks: {
        Row: {
          attempted_path: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          module: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempted_path?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          module: string
          reason?: string
          user_id: string
        }
        Update: {
          attempted_path?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          module?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      pro_appointments: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          patient_id: string | null
          patient_name: string
          scheduled_at: string
          service: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name: string
          scheduled_at: string
          service?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name?: string
          scheduled_at?: string
          service?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pro_appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      pro_plans: {
        Row: {
          billing_interval: string
          created_at: string
          features: string[]
          highlight: boolean
          id: string
          name: string
          plan_key: string
          price_cents: number
          published: boolean
          sort_order: number
          stripe_price_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_interval?: string
          created_at?: string
          features?: string[]
          highlight?: boolean
          id?: string
          name: string
          plan_key: string
          price_cents?: number
          published?: boolean
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Update: {
          billing_interval?: string
          created_at?: string
          features?: string[]
          highlight?: boolean
          id?: string
          name?: string
          plan_key?: string
          price_cents?: number
          published?: boolean
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pro_subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          id: string
          plan: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      processed_stripe_events: {
        Row: {
          event_id: string
          event_type: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type: string
          processed_at?: string
        }
        Update: {
          event_id?: string
          event_type?: string
          processed_at?: string
        }
        Relationships: []
      }
      professionals: {
        Row: {
          avatar_url: string | null
          billing: string | null
          created_at: string
          crm: string | null
          email: string | null
          had_trial: boolean | null
          id: string
          meet_link: string | null
          name: string
          phone: string | null
          plan: string | null
          plan_updated_at: string | null
          signature_url: string | null
          specialty: string
          stamp_url: string | null
          status: string
          stripe_customer_id: string | null
          subscription_id: string | null
          subscription_status: string | null
          trial_ends_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          billing?: string | null
          created_at?: string
          crm?: string | null
          email?: string | null
          had_trial?: boolean | null
          id?: string
          meet_link?: string | null
          name: string
          phone?: string | null
          plan?: string | null
          plan_updated_at?: string | null
          signature_url?: string | null
          specialty?: string
          stamp_url?: string | null
          status?: string
          stripe_customer_id?: string | null
          subscription_id?: string | null
          subscription_status?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          billing?: string | null
          created_at?: string
          crm?: string | null
          email?: string | null
          had_trial?: boolean | null
          id?: string
          meet_link?: string | null
          name?: string
          phone?: string | null
          plan?: string | null
          plan_updated_at?: string | null
          signature_url?: string | null
          specialty?: string
          stamp_url?: string | null
          status?: string
          stripe_customer_id?: string | null
          subscription_id?: string | null
          subscription_status?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          acquisition_source: string | null
          availability_online: boolean
          available_hours: Json | null
          avatar_url: string | null
          bio: string | null
          card_link: string | null
          consultation_price: number | null
          council_document_path: string | null
          council_number: string | null
          council_state: string | null
          created_at: string
          crm: string | null
          directory_grandfathered: boolean
          email: string
          id: string
          interval_minutes: number
          meet_link: string | null
          min_advance_hours: number
          name: string
          office_address: string | null
          payment_status: string
          phone: string | null
          pix_key: string | null
          plan: string
          professional_type: string
          profile_slug: string | null
          referral_code: string | null
          referred_by: string | null
          slot_duration: number | null
          stripe_account_id: string | null
          stripe_onboarding_complete: boolean
          suspended_until: string | null
          trial_start_date: string | null
          updated_at: string
          user_id: string
          user_type: string
          verification_status: string
          work_modes: string[]
        }
        ComputedFields: never
        Insert: {
          acquisition_source?: string | null
          availability_online?: boolean
          available_hours?: Json | null
          avatar_url?: string | null
          bio?: string | null
          card_link?: string | null
          consultation_price?: number | null
          council_document_path?: string | null
          council_number?: string | null
          council_state?: string | null
          created_at?: string
          crm?: string | null
          directory_grandfathered?: boolean
          email: string
          id?: string
          interval_minutes?: number
          meet_link?: string | null
          min_advance_hours?: number
          name: string
          office_address?: string | null
          payment_status?: string
          phone?: string | null
          pix_key?: string | null
          plan?: string
          professional_type?: string
          profile_slug?: string | null
          referral_code?: string | null
          referred_by?: string | null
          slot_duration?: number | null
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean
          suspended_until?: string | null
          trial_start_date?: string | null
          updated_at?: string
          user_id: string
          user_type?: string
          verification_status?: string
          work_modes?: string[]
        }
        Update: {
          acquisition_source?: string | null
          availability_online?: boolean
          available_hours?: Json | null
          avatar_url?: string | null
          bio?: string | null
          card_link?: string | null
          consultation_price?: number | null
          council_document_path?: string | null
          council_number?: string | null
          council_state?: string | null
          created_at?: string
          crm?: string | null
          directory_grandfathered?: boolean
          email?: string
          id?: string
          interval_minutes?: number
          meet_link?: string | null
          min_advance_hours?: number
          name?: string
          office_address?: string | null
          payment_status?: string
          phone?: string | null
          pix_key?: string | null
          plan?: string
          professional_type?: string
          profile_slug?: string | null
          referral_code?: string | null
          referred_by?: string | null
          slot_duration?: number | null
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean
          suspended_until?: string | null
          trial_start_date?: string | null
          updated_at?: string
          user_id?: string
          user_type?: string
          verification_status?: string
          work_modes?: string[]
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      qr_partners: {
        Row: {
          created_at: string
          created_by: string | null
          full_url: string
          id: string
          pousada_name: string
          scan_count: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          full_url: string
          id?: string
          pousada_name: string
          scan_count?: number
          slug: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          full_url?: string
          id?: string
          pousada_name?: string
          scan_count?: number
          slug?: string
        }
        Relationships: []
      }
      redirect_audit_events: {
        Row: {
          created_at: string
          flow: string
          id: string
          outcome: string
          preserved_keys: string[]
          resolved_path: string | null
          source: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          flow: string
          id?: string
          outcome: string
          preserved_keys?: string[]
          resolved_path?: string | null
          source: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          flow?: string
          id?: string
          outcome?: string
          preserved_keys?: string[]
          resolved_path?: string | null
          source?: string
          user_id?: string | null
        }
        Relationships: []
      }
      salbscore_documentos: {
        Row: {
          created_at: string
          dados_documento: NonNullable<Json>
          emitido_em: string
          faixa_emissao: string
          file_path: string | null
          hash_code: string
          id: string
          score_emissao: number
          tipo: string
          user_id: string
          valido_ate: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_documento?: NonNullable<Json>
          emitido_em?: string
          faixa_emissao: string
          file_path?: string | null
          hash_code: string
          id?: string
          score_emissao: number
          tipo: string
          user_id: string
          valido_ate?: string
        }
        Update: {
          created_at?: string
          dados_documento?: NonNullable<Json>
          emitido_em?: string
          faixa_emissao?: string
          file_path?: string | null
          hash_code?: string
          id?: string
          score_emissao?: number
          tipo?: string
          user_id?: string
          valido_ate?: string
        }
        Relationships: []
      }
      salbscore_historico: {
        Row: {
          calculado_em: string
          componentes: NonNullable<Json>
          created_at: string
          faixa: string
          id: string
          score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calculado_em?: string
          componentes?: NonNullable<Json>
          created_at?: string
          faixa: string
          id?: string
          score: number
          user_id: string
        }
        Update: {
          calculado_em?: string
          componentes?: NonNullable<Json>
          created_at?: string
          faixa?: string
          id?: string
          score?: number
          user_id?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          consultation_price: number | null
          created_at: string
          id: string
          notes: string | null
          patient_address: string | null
          patient_birth_date: string | null
          patient_cpf: string | null
          patient_data: Json | null
          patient_email: string | null
          patient_name: string | null
          patient_phone: string | null
          payment_status: string
          prescription_data: Json | null
          prescription_image_path: string | null
          professional_id: string
          receipt_url: string | null
          service_type: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consultation_price?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          patient_address?: string | null
          patient_birth_date?: string | null
          patient_cpf?: string | null
          patient_data?: Json | null
          patient_email?: string | null
          patient_name?: string | null
          patient_phone?: string | null
          payment_status?: string
          prescription_data?: Json | null
          prescription_image_path?: string | null
          professional_id: string
          receipt_url?: string | null
          service_type?: string
          status?: string
          updated_at?: string
        }
        Update: {
          consultation_price?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          patient_address?: string | null
          patient_birth_date?: string | null
          patient_cpf?: string | null
          patient_data?: Json | null
          patient_email?: string | null
          patient_name?: string | null
          patient_phone?: string | null
          payment_status?: string
          prescription_data?: Json | null
          prescription_image_path?: string | null
          professional_id?: string
          receipt_url?: string | null
          service_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      teleconsultations: {
        Row: {
          created_at: string
          date: string
          duration: number | null
          id: string
          notes: string | null
          patient_id: string | null
          patient_name: string
          room_name: string | null
          room_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          duration?: number | null
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name: string
          room_name?: string | null
          room_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          duration?: number | null
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name?: string
          room_name?: string | null
          room_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teleconsultations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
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
      [_ in never]: never
    }
    Functions: {
      admin_professional_slugs: {
        Args: Record<PropertyKey, never>
        Returns: {
          profile_slug: string
          user_id: string
        }[]
      }
      admin_professionals_overview: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          name: string
          next_appointment: string
          payment_status: string
          plan: string
          professional_type: string
          sub_plan: string
          sub_status: string
          total_appointments: number
          upcoming_count: number
          user_id: string
        }[]
      }
      audit_rls_coverage: {
        Args: Record<PropertyKey, never>
        Returns: {
          has_delete: boolean
          has_insert: boolean
          has_select: boolean
          has_update: boolean
          notes: string
          rls_enabled: boolean
          status: string
          table_name: string
          user_scoped: boolean
        }[]
      }
      check_and_apply_suspension: {
        Args: { _user_id: string }
        Returns: boolean
      }
      check_and_record_rate_limit: {
        Args: {
          _action: string
          _key_type: string
          _key_value: string
          _window_seconds?: number
        }
        Returns: {
          allowed: boolean
          attempts: number
          locked_until: string
          reason: string
        }[]
      }
      check_email_user_type: { Args: { check_email: string }; Returns: string }
      check_rls_health: {
        Args: Record<PropertyKey, never>
        Returns: {
          checked_at: string
          failing_tables: string[]
          overall_ok: boolean
        }[]
      }
      check_salbscore_security_health: {
        Args: Record<PropertyKey, never>
        Returns: {
          action_hint: string
          check_key: string
          label: string
          message: string
          status: string
        }[]
      }
      claim_mentor_question: {
        Args: { p_content: string; p_user_id: string }
        Returns: Json
      }
      clear_rate_limit: {
        Args: { _action: string; _key_type: string; _key_value: string }
        Returns: undefined
      }
      export_lgpd_subject_data: {
        Args: { _subject_user_id: string }
        Returns: Json
      }
      get_ambassador_spots_taken: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_lgpd_requests: {
        Args: { _limit?: number; _status?: string; _type?: string }
        Returns: {
          created_at: string
          export_data: Json | null
          fulfilled_at: string | null
          fulfilled_by: string | null
          id: string
          notes: string | null
          request_type: string
          requester_user_id: string | null
          status: string
          subject_email: string | null
          subject_name: string | null
          subject_user_id: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "lgpd_subject_requests"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_partner_by_slug: {
        Args: { _slug: string }
        Returns: {
          discount_percent: number
          name: string
          slug: string
          status: string
        }[]
      }
      get_partner_public_info: {
        Args: { _slug: string }
        Returns: {
          discount_percent: number
          name: string
          slug: string
          status: string
        }[]
      }
      get_partner_referrals: {
        Args: { _slug: string }
        Returns: {
          created_at: string
          email: string
          name: string
          payment_status: string
          plan: string
          professional_type: string
          user_id: string
        }[]
      }
      get_partners_with_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_subscribers: number
          commission_percent: number
          contact_email: string
          contact_name: string
          created_at: string
          discount_percent: number
          id: string
          name: string
          slug: string
          status: string
          total_referrals: number
        }[]
      }
      get_pii_access_logs:
        | {
            Args: {
              _action?: string
              _actor?: string
              _actor_email?: string
              _from?: string
              _limit?: number
              _patient?: string
              _table?: string
              _to?: string
            }
            Returns: {
              action: string
              actor_email: string
              actor_status: string
              actor_user_id: string
              created_at: string
              id: string
              ip_address: string
              patient_id: string
              patient_name: string
              prev_hash: string
              reason: string
              resource_id: string
              resource_table: string
              row_hash: string
            }[]
          }
        | {
            Args: {
              _action?: string
              _actor?: string
              _actor_email?: string
              _actor_status?: string
              _from?: string
              _limit?: number
              _patient?: string
              _table?: string
              _to?: string
            }
            Returns: {
              action: string
              actor_email: string
              actor_status: string
              actor_user_id: string
              created_at: string
              id: string
              ip_address: string
              patient_id: string
              patient_name: string
              prev_hash: string
              reason: string
              resource_id: string
              resource_table: string
              row_hash: string
            }[]
          }
      get_professional_payment_info: {
        Args: { target_user_id: string }
        Returns: {
          card_link: string
          pix_key: string
          user_id: string
        }[]
      }
      get_public_professionals: {
        Args: { specialty_filter?: string }
        Returns: {
          available_hours: Json
          avatar_url: string
          bio: string
          consultation_price: number
          council_number: string
          council_state: string
          crm: string
          interval_minutes: number
          meet_link: string
          min_advance_hours: number
          name: string
          phone: string
          professional_type: string
          slot_duration: number
          user_id: string
        }[]
      }
      get_public_profile_by_slug: {
        Args: { _slug: string }
        Returns: {
          bio: string
          council_number: string
          council_state: string
          email: string
          name: string
          phone: string
          professional_type: string
          profile_slug: string
        }[]
      }
      get_public_salbscore_by_slug: {
        Args: { _slug: string }
        Returns: {
          avatar_url: string
          bio: string
          calculado_em: string
          council_number: string
          council_state: string
          faixa: string
          meses_ativo: number
          professional_name: string
          professional_type: string
          profile_slug: string
          score: number
        }[]
      }
      get_rls_policies_for_table: {
        Args: { _table: string }
        Returns: {
          command: string
          permissive: string
          policy_name: string
          roles: string[]
          using_expr: string
          with_check_expr: string
        }[]
      }
      has_active_paid_plan: { Args: { _user_id: string }; Returns: boolean }
      has_active_pro: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_qr_scan: { Args: { _slug: string }; Returns: undefined }
      is_admin_or_contador: { Args: { _user_id: string }; Returns: boolean }
      is_privileged_writer: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      log_pii_view: {
        Args: {
          _patient_id?: string
          _patient_name?: string
          _reason?: string
          _resource_id: string
          _resource_table: string
        }
        Returns: undefined
      }
      merge_demo_counters: {
        Args: { _guest_id: string }
        Returns: {
          appointments_created: number
          created_at: string
          guest_id: string | null
          id: string
          last_synced_at: string
          patients_created: number
          telehealth_attempts: number
          telehealth_views: number
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "demo_usage_counters"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      purge_pii_access_log: {
        Args: { _retention_days?: number }
        Returns: number
      }
      verify_academy_certificate: {
        Args: { _code: string }
        Returns: {
          code: string
          holder_name: string
          issued_at: string
          language: string
          score: number
          slug: string
        }[]
      }
      verify_document_by_hash: {
        Args: { _hash: string }
        Returns: {
          council_number: string
          council_state: string
          created_at: string
          document_type: string
          patient_name: string
          professional_name: string
          professional_type: string
          signed_icp: boolean
        }[]
      }
      verify_pii_access_log_chain: {
        Args: { _limit?: number }
        Returns: {
          first_invalid_at: string
          first_invalid_id: string
          ok: boolean
          total: number
        }[]
      }
      verify_salbscore_document_by_hash: {
        Args: { _hash: string }
        Returns: {
          conselho: string
          dados_publicos: Json
          emitido_em: string
          faixa_emissao: string
          is_valid: boolean
          professional_name_partial: string
          score_emissao: number
          tipo: string
          valido_ate: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "contador" | "user"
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
      app_role: ["admin", "contador", "user"],
    },
  },
} as const
