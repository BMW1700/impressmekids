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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      account_verification_requests: {
        Row: {
          created_at: string
          denial_reason: string | null
          district_id: string
          district_name: string
          email: string
          full_name: string
          id: string
          profile_id: string
          requested_role: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          denial_reason?: string | null
          district_id: string
          district_name: string
          email: string
          full_name: string
          id?: string
          profile_id: string
          requested_role: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          denial_reason?: string | null
          district_id?: string
          district_name?: string
          email?: string
          full_name?: string
          id?: string
          profile_id?: string
          requested_role?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_verification_requests_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "account_verification_requests_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "account_verification_requests_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "account_verification_requests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_verification_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_evaluation_jobs: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          idempotency_key: string
          job_type: string
          locked_at: string | null
          max_attempts: number
          next_attempt_at: string
          payload: NonNullable<Json>
          result: Json | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          idempotency_key: string
          job_type?: string
          locked_at?: string | null
          max_attempts?: number
          next_attempt_at?: string
          payload?: NonNullable<Json>
          result?: Json | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          idempotency_key?: string
          job_type?: string
          locked_at?: string | null
          max_attempts?: number
          next_attempt_at?: string
          payload?: NonNullable<Json>
          result?: Json | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_evaluation_jobs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      answers: {
        Row: {
          answer_text: string
          correct: boolean
          created_at: string
          grading_method: string
          id: string
          match_event_id: string
          points_awarded: number
          tournament_player_id: string
        }
        ComputedFields: never
        Insert: {
          answer_text: string
          correct: boolean
          created_at?: string
          grading_method: string
          id?: string
          match_event_id: string
          points_awarded?: number
          tournament_player_id: string
        }
        Update: {
          answer_text?: string
          correct?: boolean
          created_at?: string
          grading_method?: string
          id?: string
          match_event_id?: string
          points_awarded?: number
          tournament_player_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "answers_match_event_id_fkey"
            columns: ["match_event_id"]
            isOneToOne: false
            referencedRelation: "match_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "answers_tournament_player_id_fkey"
            columns: ["tournament_player_id"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
        ]
      }
      app_settings: {
        Row: {
          demo_gate_enabled: boolean
          id: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          demo_gate_enabled?: boolean
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          demo_gate_enabled?: boolean
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      assignment_answers: {
        Row: {
          answer_data: NonNullable<Json>
          answer_type: Database["public"]["Enums"]["question_type"]
          aura_record_id: string | null
          created_at: string
          id: string
          is_correct: boolean | null
          points_earned: number | null
          question_id: string
          status: Database["public"]["Enums"]["answer_status"]
          submission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_data?: NonNullable<Json>
          answer_type: Database["public"]["Enums"]["question_type"]
          aura_record_id?: string | null
          created_at?: string
          id?: string
          is_correct?: boolean | null
          points_earned?: number | null
          question_id: string
          status?: Database["public"]["Enums"]["answer_status"]
          submission_id: string
          updated_at?: string
        }
        Update: {
          answer_data?: NonNullable<Json>
          answer_type?: Database["public"]["Enums"]["question_type"]
          aura_record_id?: string | null
          created_at?: string
          id?: string
          is_correct?: boolean | null
          points_earned?: number | null
          question_id?: string
          status?: Database["public"]["Enums"]["answer_status"]
          submission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_answers_aura_record_id_fkey"
            columns: ["aura_record_id"]
            isOneToOne: false
            referencedRelation: "aura_records"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "assignment_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_answers_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "assignment_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string | null
          student_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "assignment_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_groups: {
        Row: {
          assignment_id: string
          created_at: string | null
          group_name: string
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string | null
          group_name: string
          id?: string
          updated_at?: string | null
        }
        Update: {
          assignment_id?: string
          created_at?: string | null
          group_name?: string
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assignment_groups_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_questions: {
        Row: {
          assignment_id: string
          created_at: string
          id: string
          points: number
          question_data: NonNullable<Json>
          question_type: Database["public"]["Enums"]["question_type"]
          sequence: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string
          id?: string
          points?: number
          question_data?: NonNullable<Json>
          question_type: Database["public"]["Enums"]["question_type"]
          sequence: number
          updated_at?: string
        }
        Update: {
          assignment_id?: string
          created_at?: string
          id?: string
          points?: number
          question_data?: NonNullable<Json>
          question_type?: Database["public"]["Enums"]["question_type"]
          sequence?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_questions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_rubrics: {
        Row: {
          assignment_id: string
          created_at: string | null
          id: string
          rubric_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string | null
          id?: string
          rubric_id: string
        }
        Update: {
          assignment_id?: string
          created_at?: string | null
          id?: string
          rubric_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_rubrics_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: true
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_rubrics_rubric_id_fkey"
            columns: ["rubric_id"]
            isOneToOne: false
            referencedRelation: "rubrics"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_standards: {
        Row: {
          assignment_id: string
          created_at: string
          id: string
          standard_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string
          id?: string
          standard_id: string
        }
        Update: {
          assignment_id?: string
          created_at?: string
          id?: string
          standard_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_standards_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_standards_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "learning_standards"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_submissions: {
        Row: {
          anti_cheating_metadata: Json | null
          assignment_id: string
          attempt_number: number
          created_at: string
          focus_violations: number | null
          grade: number | null
          graded_at: string | null
          group_id: string | null
          id: string
          started_at: string | null
          status: string
          student_id: string
          submitted_at: string | null
          submitted_by: string | null
          teacher_feedback: string | null
          time_taken_seconds: number | null
          timer_expired: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anti_cheating_metadata?: Json | null
          assignment_id: string
          attempt_number?: number
          created_at?: string
          focus_violations?: number | null
          grade?: number | null
          graded_at?: string | null
          group_id?: string | null
          id?: string
          started_at?: string | null
          status?: string
          student_id: string
          submitted_at?: string | null
          submitted_by?: string | null
          teacher_feedback?: string | null
          time_taken_seconds?: number | null
          timer_expired?: boolean | null
          updated_at?: string
        }
        Update: {
          anti_cheating_metadata?: Json | null
          assignment_id?: string
          attempt_number?: number
          created_at?: string
          focus_violations?: number | null
          grade?: number | null
          graded_at?: string | null
          group_id?: string | null
          id?: string
          started_at?: string | null
          status?: string
          student_id?: string
          submitted_at?: string | null
          submitted_by?: string | null
          teacher_feedback?: string | null
          time_taken_seconds?: number | null
          timer_expired?: boolean | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_submissions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_submissions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "assignment_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_submissions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          assignment_type: string
          category: string
          classroom_id: string
          created_at: string
          description: string | null
          due_date: string | null
          enable_realtime_coaching: boolean | null
          focus_detection: boolean | null
          id: string
          is_group_assignment: boolean | null
          is_posted: boolean | null
          isolation_mode: boolean | null
          max_attempts: number
          passage_metadata: Json | null
          passage_text: string
          question_count: number | null
          shuffle_answers: boolean | null
          shuffle_questions: boolean | null
          status: string
          teacher_id: string
          time_per_question_seconds: number | null
          timer_minutes: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_type?: string
          category?: string
          classroom_id: string
          created_at?: string
          description?: string | null
          due_date?: string | null
          enable_realtime_coaching?: boolean | null
          focus_detection?: boolean | null
          id?: string
          is_group_assignment?: boolean | null
          is_posted?: boolean | null
          isolation_mode?: boolean | null
          max_attempts?: number
          passage_metadata?: Json | null
          passage_text: string
          question_count?: number | null
          shuffle_answers?: boolean | null
          shuffle_questions?: boolean | null
          status?: string
          teacher_id: string
          time_per_question_seconds?: number | null
          timer_minutes?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          assignment_type?: string
          category?: string
          classroom_id?: string
          created_at?: string
          description?: string | null
          due_date?: string | null
          enable_realtime_coaching?: boolean | null
          focus_detection?: boolean | null
          id?: string
          is_group_assignment?: boolean | null
          is_posted?: boolean | null
          isolation_mode?: boolean | null
          max_attempts?: number
          passage_metadata?: Json | null
          passage_text?: string
          question_count?: number | null
          shuffle_answers?: boolean | null
          shuffle_questions?: boolean | null
          status?: string
          teacher_id?: string
          time_per_question_seconds?: number | null
          timer_minutes?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_records: {
        Row: {
          classroom_id: string
          created_at: string | null
          date: string
          id: string
          recorded_by: string
          status: string
          student_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string | null
          date: string
          id?: string
          recorded_by: string
          status: string
          student_id: string
          updated_at?: string | null
        }
        Update: {
          classroom_id?: string
          created_at?: string | null
          date?: string
          id?: string
          recorded_by?: string
          status?: string
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      aura_access_log: {
        Row: {
          access_context: string | null
          access_type: string
          accessed_by: string
          accessed_student: string
          created_at: string
          id: string
          ip_address: unknown
          record_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          access_context?: string | null
          access_type: string
          accessed_by: string
          accessed_student: string
          created_at?: string
          id?: string
          ip_address?: unknown
          record_id?: string | null
          user_agent?: string | null
        }
        Update: {
          access_context?: string | null
          access_type?: string
          accessed_by?: string
          accessed_student?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          record_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      aura_processing_failures: {
        Row: {
          created_at: string
          error_json: NonNullable<Json>
          id: string
          profile_id: string | null
          request_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_json: NonNullable<Json>
          id?: string
          profile_id?: string | null
          request_id: string
        }
        Update: {
          created_at?: string
          error_json?: NonNullable<Json>
          id?: string
          profile_id?: string | null
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "aura_processing_failures_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      aura_records: {
        Row: {
          annotation_quality_score: number | null
          asr_confidence: number
          audio_url: string
          avg_silence_ms: number
          bloom_taxonomy_distribution: Json | null
          clarity: number
          coaching_effectiveness: number | null
          comprehension_score: number | null
          confidence: number
          context_text: string | null
          created_at: string
          diarization_confidence: number | null
          difficulty_score: number | null
          duration_s: number
          evidence: Json | null
          eye_contact_score: number | null
          feedback: NonNullable<Json>
          filler_word_count: number | null
          filler_words: Json | null
          grade: number | null
          highlight_count: number | null
          highlight_patterns: Json | null
          id: string
          language: string
          literacy_transfer_matrix: Json | null
          pace: number
          pacing_score: number | null
          pause_count: number
          performance_metrics: Json | null
          presentation_confidence_score: number | null
          presentation_duration_target: number | null
          presentation_metrics: Json | null
          presentation_topic: string | null
          presentation_type: string | null
          profile_id: string
          pronunciation_flags: Json | null
          prosody_comprehension_correlation: Json | null
          question_id: string | null
          reading_assignment_id: string | null
          reading_type: string | null
          realtime_feedback: Json | null
          request_id: string
          semantic_clusters: Json | null
          speaker_segments: Json | null
          structure_score: number | null
          suggested_exercises: Json | null
          transcript: string
          words: number
          wpm: number
        }
        ComputedFields: never
        Insert: {
          annotation_quality_score?: number | null
          asr_confidence: number
          audio_url: string
          avg_silence_ms: number
          bloom_taxonomy_distribution?: Json | null
          clarity: number
          coaching_effectiveness?: number | null
          comprehension_score?: number | null
          confidence: number
          context_text?: string | null
          created_at?: string
          diarization_confidence?: number | null
          difficulty_score?: number | null
          duration_s: number
          evidence?: Json | null
          eye_contact_score?: number | null
          feedback?: NonNullable<Json>
          filler_word_count?: number | null
          filler_words?: Json | null
          grade?: number | null
          highlight_count?: number | null
          highlight_patterns?: Json | null
          id?: string
          language: string
          literacy_transfer_matrix?: Json | null
          pace: number
          pacing_score?: number | null
          pause_count: number
          performance_metrics?: Json | null
          presentation_confidence_score?: number | null
          presentation_duration_target?: number | null
          presentation_metrics?: Json | null
          presentation_topic?: string | null
          presentation_type?: string | null
          profile_id: string
          pronunciation_flags?: Json | null
          prosody_comprehension_correlation?: Json | null
          question_id?: string | null
          reading_assignment_id?: string | null
          reading_type?: string | null
          realtime_feedback?: Json | null
          request_id: string
          semantic_clusters?: Json | null
          speaker_segments?: Json | null
          structure_score?: number | null
          suggested_exercises?: Json | null
          transcript: string
          words: number
          wpm: number
        }
        Update: {
          annotation_quality_score?: number | null
          asr_confidence?: number
          audio_url?: string
          avg_silence_ms?: number
          bloom_taxonomy_distribution?: Json | null
          clarity?: number
          coaching_effectiveness?: number | null
          comprehension_score?: number | null
          confidence?: number
          context_text?: string | null
          created_at?: string
          diarization_confidence?: number | null
          difficulty_score?: number | null
          duration_s?: number
          evidence?: Json | null
          eye_contact_score?: number | null
          feedback?: NonNullable<Json>
          filler_word_count?: number | null
          filler_words?: Json | null
          grade?: number | null
          highlight_count?: number | null
          highlight_patterns?: Json | null
          id?: string
          language?: string
          literacy_transfer_matrix?: Json | null
          pace?: number
          pacing_score?: number | null
          pause_count?: number
          performance_metrics?: Json | null
          presentation_confidence_score?: number | null
          presentation_duration_target?: number | null
          presentation_metrics?: Json | null
          presentation_topic?: string | null
          presentation_type?: string | null
          profile_id?: string
          pronunciation_flags?: Json | null
          prosody_comprehension_correlation?: Json | null
          question_id?: string | null
          reading_assignment_id?: string | null
          reading_type?: string | null
          realtime_feedback?: Json | null
          request_id?: string
          semantic_clusters?: Json | null
          speaker_segments?: Json | null
          structure_score?: number | null
          suggested_exercises?: Json | null
          transcript?: string
          words?: number
          wpm?: number
        }
        Relationships: [
          {
            foreignKeyName: "aura_records_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aura_records_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aura_records_reading_assignment_id_fkey"
            columns: ["reading_assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      authority_alert_sources: {
        Row: {
          api_key_hash: string | null
          created_at: string | null
          id: string
          is_verified: boolean | null
          last_verified_at: string | null
          school_id: string | null
          source_name: string
          source_type: string
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_hash?: string | null
          created_at?: string | null
          id?: string
          is_verified?: boolean | null
          last_verified_at?: string | null
          school_id?: string | null
          source_name: string
          source_type: string
          webhook_url?: string | null
        }
        Update: {
          api_key_hash?: string | null
          created_at?: string | null
          id?: string
          is_verified?: boolean | null
          last_verified_at?: string | null
          school_id?: string | null
          source_name?: string
          source_type?: string
          webhook_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "authority_alert_sources_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "authority_alert_sources_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "authority_alert_sources_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      backup_audit_log: {
        Row: {
          action_details: Json | null
          action_type: string
          backup_id: string | null
          created_at: string
          error_message: string | null
          id: string
          performed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action_details?: Json | null
          action_type: string
          backup_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          performed_by?: string | null
          status: string
        }
        Update: {
          action_details?: Json | null
          action_type?: string
          backup_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          performed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "backup_audit_log_backup_id_fkey"
            columns: ["backup_id"]
            isOneToOne: false
            referencedRelation: "cold_storage_backups"
            referencedColumns: ["id"]
          },
        ]
      }
      behavior_categories: {
        Row: {
          category_type: string
          classroom_id: string
          color: string | null
          created_at: string
          icon: string | null
          id: string
          is_default: boolean | null
          name: string
          point_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_type: string
          classroom_id: string
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          point_value: number
          updated_at?: string
        }
        Update: {
          category_type?: string
          classroom_id?: string
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          point_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "behavior_categories_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      behavior_records: {
        Row: {
          category_id: string
          classroom_id: string
          created_at: string
          id: string
          notes: string | null
          points: number
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          classroom_id: string
          created_at?: string
          id?: string
          notes?: string | null
          points: number
          student_id: string
          teacher_id: string
        }
        Update: {
          category_id?: string
          classroom_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          points?: number
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "behavior_records_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "behavior_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "behavior_records_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "behavior_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "behavior_records_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      benchmark_assessment_periods: {
        Row: {
          classroom_id: string
          created_at: string
          created_by: string
          end_date: string
          id: string
          is_active: boolean | null
          period_name: string
          school_year: string
          screening_passage_id: string | null
          start_date: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          created_by: string
          end_date: string
          id?: string
          is_active?: boolean | null
          period_name: string
          school_year: string
          screening_passage_id?: string | null
          start_date: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          created_by?: string
          end_date?: string
          id?: string
          is_active?: boolean | null
          period_name?: string
          school_year?: string
          screening_passage_id?: string | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "benchmark_assessment_periods_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "benchmark_assessment_periods_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      boss_rush_attempts: {
        Row: {
          bosses_defeated: number
          created_at: string
          current_boss_index: number
          ended_at: string | null
          id: string
          longest_streak: number
          started_at: string
          status: string
          student_id: string
          time_taken_seconds: number | null
          total_damage_dealt: number
          total_gold_earned: number
          total_words_read: number
          total_xp_earned: number
        }
        ComputedFields: never
        Insert: {
          bosses_defeated?: number
          created_at?: string
          current_boss_index?: number
          ended_at?: string | null
          id?: string
          longest_streak?: number
          started_at?: string
          status?: string
          student_id: string
          time_taken_seconds?: number | null
          total_damage_dealt?: number
          total_gold_earned?: number
          total_words_read?: number
          total_xp_earned?: number
        }
        Update: {
          bosses_defeated?: number
          created_at?: string
          current_boss_index?: number
          ended_at?: string | null
          id?: string
          longest_streak?: number
          started_at?: string
          status?: string
          student_id?: string
          time_taken_seconds?: number | null
          total_damage_dealt?: number
          total_gold_earned?: number
          total_words_read?: number
          total_xp_earned?: number
        }
        Relationships: []
      }
      campaign_assets: {
        Row: {
          asset_key: string
          asset_type: string
          asset_url: string | null
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_key: string
          asset_type?: string
          asset_url?: string | null
          created_at?: string
          id?: string
          updated_at?: string
        }
        Update: {
          asset_key?: string
          asset_type?: string
          asset_url?: string | null
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      campaign_battle_sessions: {
        Row: {
          battle_status: string
          correct_words: number
          created_at: string
          current_streak: number
          damage_dealt: number
          ended_at: string | null
          enemy_current_hp: number
          enemy_max_hp: number
          enemy_type: string
          grade_mode: string
          id: string
          longest_streak: number
          player_hp: number
          player_max_hp: number
          started_at: string
          story_category: string | null
          story_title: string
          student_id: string
          words_read: number
          world_number: number
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          battle_status?: string
          correct_words?: number
          created_at?: string
          current_streak?: number
          damage_dealt?: number
          ended_at?: string | null
          enemy_current_hp?: number
          enemy_max_hp?: number
          enemy_type?: string
          grade_mode?: string
          id?: string
          longest_streak?: number
          player_hp?: number
          player_max_hp?: number
          started_at?: string
          story_category?: string | null
          story_title: string
          student_id: string
          words_read?: number
          world_number?: number
          xp_earned?: number
        }
        Update: {
          battle_status?: string
          correct_words?: number
          created_at?: string
          current_streak?: number
          damage_dealt?: number
          ended_at?: string | null
          enemy_current_hp?: number
          enemy_max_hp?: number
          enemy_type?: string
          grade_mode?: string
          id?: string
          longest_streak?: number
          player_hp?: number
          player_max_hp?: number
          started_at?: string
          story_category?: string | null
          story_title?: string
          student_id?: string
          words_read?: number
          world_number?: number
          xp_earned?: number
        }
        Relationships: []
      }
      campaign_progress: {
        Row: {
          books_rescued: number
          boss_rush_best_time_seconds: number | null
          boss_rush_completions: number | null
          boss_rush_unlocked: boolean | null
          created_at: string
          current_world: number
          equipped_pet_id: string | null
          grade_mode: string
          grog_battles_won: number
          id: string
          last_login_date: string | null
          login_streak: number | null
          longest_login_streak: number | null
          longest_streak: number
          student_id: string
          total_achievements: number | null
          total_damage_dealt: number
          total_gold: number | null
          total_xp_earned: number
          updated_at: string
          victory_arena_completions: number | null
          victory_arena_unlocked: Json | null
          world_progress: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          books_rescued?: number
          boss_rush_best_time_seconds?: number | null
          boss_rush_completions?: number | null
          boss_rush_unlocked?: boolean | null
          created_at?: string
          current_world?: number
          equipped_pet_id?: string | null
          grade_mode?: string
          grog_battles_won?: number
          id?: string
          last_login_date?: string | null
          login_streak?: number | null
          longest_login_streak?: number | null
          longest_streak?: number
          student_id: string
          total_achievements?: number | null
          total_damage_dealt?: number
          total_gold?: number | null
          total_xp_earned?: number
          updated_at?: string
          victory_arena_completions?: number | null
          victory_arena_unlocked?: Json | null
          world_progress?: NonNullable<Json>
        }
        Update: {
          books_rescued?: number
          boss_rush_best_time_seconds?: number | null
          boss_rush_completions?: number | null
          boss_rush_unlocked?: boolean | null
          created_at?: string
          current_world?: number
          equipped_pet_id?: string | null
          grade_mode?: string
          grog_battles_won?: number
          id?: string
          last_login_date?: string | null
          login_streak?: number | null
          longest_login_streak?: number | null
          longest_streak?: number
          student_id?: string
          total_achievements?: number | null
          total_damage_dealt?: number
          total_gold?: number | null
          total_xp_earned?: number
          updated_at?: string
          victory_arena_completions?: number | null
          victory_arena_unlocked?: Json | null
          world_progress?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "campaign_progress_equipped_pet_id_fkey"
            columns: ["equipped_pet_id"]
            isOneToOne: false
            referencedRelation: "player_pets"
            referencedColumns: ["id"]
          },
        ]
      }
      castle_hero_upgrades: {
        Row: {
          grade_mode: string
          hero_id: string
          level: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          grade_mode: string
          hero_id: string
          level?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          grade_mode?: string
          hero_id?: string
          level?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      castle_swarm_campaign_progress: {
        Row: {
          best_accuracy: number
          best_wave: number
          best_words_read: number
          completed_at: string | null
          created_at: string
          grade_mode: string
          id: string
          level_id: string
          stars: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_accuracy?: number
          best_wave?: number
          best_words_read?: number
          completed_at?: string | null
          created_at?: string
          grade_mode: string
          id?: string
          level_id: string
          stars?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          best_accuracy?: number
          best_wave?: number
          best_words_read?: number
          completed_at?: string | null
          created_at?: string
          grade_mode?: string
          id?: string
          level_id?: string
          stars?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      castle_swarm_runs: {
        Row: {
          accuracy: number
          challenge_seed: string | null
          character_id: string
          coins_earned: number
          created_at: string
          ended_reason: string
          enemy_castle_hp_dealt: number
          grade_mode: string
          id: string
          knights_summoned: number
          user_id: string
          wave_reached: number
          words_read: number
        }
        ComputedFields: never
        Insert: {
          accuracy?: number
          challenge_seed?: string | null
          character_id: string
          coins_earned?: number
          created_at?: string
          ended_reason?: string
          enemy_castle_hp_dealt?: number
          grade_mode: string
          id?: string
          knights_summoned?: number
          user_id: string
          wave_reached?: number
          words_read?: number
        }
        Update: {
          accuracy?: number
          challenge_seed?: string | null
          character_id?: string
          coins_earned?: number
          created_at?: string
          ended_reason?: string
          enemy_castle_hp_dealt?: number
          grade_mode?: string
          id?: string
          knights_summoned?: number
          user_id?: string
          wave_reached?: number
          words_read?: number
        }
        Relationships: []
      }
      castle_unlocked_heroes: {
        Row: {
          grade_mode: string
          hero_id: string
          source: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          grade_mode: string
          hero_id: string
          source?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          grade_mode?: string
          hero_id?: string
          source?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      castle_upgrades: {
        Row: {
          cap_level: number
          created_at: string
          crit_level: number
          damage_level: number
          gold_find_level: number
          grade_mode: string
          hp_level: number
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cap_level?: number
          created_at?: string
          crit_level?: number
          damage_level?: number
          gold_find_level?: number
          grade_mode: string
          hp_level?: number
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cap_level?: number
          created_at?: string
          crit_level?: number
          damage_level?: number
          gold_find_level?: number
          grade_mode?: string
          hp_level?: number
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      challenge_settings: {
        Row: {
          created_at: string
          id: string
          level: number
          lock_enabled: boolean
          lock_pin_hash: string | null
          lock_set_by: string | null
          notes: string | null
          overridden_by_teacher: boolean
          set_by: string | null
          set_by_role: string | null
          student_id: string
          teacher_override_at: string | null
          teacher_override_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level?: number
          lock_enabled?: boolean
          lock_pin_hash?: string | null
          lock_set_by?: string | null
          notes?: string | null
          overridden_by_teacher?: boolean
          set_by?: string | null
          set_by_role?: string | null
          student_id: string
          teacher_override_at?: string | null
          teacher_override_by?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: number
          lock_enabled?: boolean
          lock_pin_hash?: string | null
          lock_set_by?: string | null
          notes?: string | null
          overridden_by_teacher?: boolean
          set_by?: string | null
          set_by_role?: string | null
          student_id?: string
          teacher_override_at?: string | null
          teacher_override_by?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      classroom_announcements: {
        Row: {
          announcement_type: string
          classroom_id: string
          content: string
          created_at: string
          id: string
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          announcement_type?: string
          classroom_id: string
          content: string
          created_at?: string
          id?: string
          teacher_id: string
          title: string
        }
        Update: {
          announcement_type?: string
          classroom_id?: string
          content?: string
          created_at?: string
          id?: string
          teacher_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_announcements_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classroom_announcements_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_features: {
        Row: {
          classroom_id: string
          created_at: string | null
          display_order: number | null
          enabled_at: string | null
          feature_id: string
          id: string
          is_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string | null
          display_order?: number | null
          enabled_at?: string | null
          feature_id: string
          id?: string
          is_enabled?: boolean
        }
        Update: {
          classroom_id?: string
          created_at?: string | null
          display_order?: number | null
          enabled_at?: string | null
          feature_id?: string
          id?: string
          is_enabled?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "classroom_features_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_join_requests: {
        Row: {
          classroom_id: string
          id: string
          requested_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          id?: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id: string
        }
        Update: {
          classroom_id?: string
          id?: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_join_requests_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_login_attempts: {
        Row: {
          classroom_code: string | null
          created_at: string
          id: string
          ip_bucket: string
          success: boolean
          username: string | null
        }
        ComputedFields: never
        Insert: {
          classroom_code?: string | null
          created_at?: string
          id?: string
          ip_bucket?: string
          success?: boolean
          username?: string | null
        }
        Update: {
          classroom_code?: string | null
          created_at?: string
          id?: string
          ip_bucket?: string
          success?: boolean
          username?: string | null
        }
        Relationships: []
      }
      classroom_students: {
        Row: {
          classroom_id: string
          id: string
          joined_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          id?: string
          joined_at?: string
          student_id: string
        }
        Update: {
          classroom_id?: string
          id?: string
          joined_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_students_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classroom_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_syllabus: {
        Row: {
          classroom_id: string
          created_at: string
          file_name: string | null
          file_size: number | null
          file_url: string | null
          grade_weights: NonNullable<Json>
          id: string
          is_posted: boolean
          mime_type: string | null
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          grade_weights?: NonNullable<Json>
          id?: string
          is_posted?: boolean
          mime_type?: string | null
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          grade_weights?: NonNullable<Json>
          id?: string
          is_posted?: boolean
          mime_type?: string | null
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_syllabus_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: true
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classroom_syllabus_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_tab_orders: {
        Row: {
          classroom_id: string
          created_at: string
          id: string
          tab_order: string[]
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          id?: string
          tab_order: string[]
          teacher_id: string
          updated_at?: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          id?: string
          tab_order?: string[]
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_tab_orders_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "classroom_tab_orders_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      classrooms: {
        Row: {
          created_at: string
          end_time: string | null
          grade: number | null
          id: string
          is_demo: boolean
          join_code: string
          location: string | null
          meeting_days: string[] | null
          name: string
          schedule_end_date: string | null
          schedule_start_date: string | null
          start_time: string | null
          subject: string | null
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time?: string | null
          grade?: number | null
          id?: string
          is_demo?: boolean
          join_code: string
          location?: string | null
          meeting_days?: string[] | null
          name: string
          schedule_end_date?: string | null
          schedule_start_date?: string | null
          start_time?: string | null
          subject?: string | null
          teacher_id: string
        }
        Update: {
          created_at?: string
          end_time?: string | null
          grade?: number | null
          id?: string
          is_demo?: boolean
          join_code?: string
          location?: string | null
          meeting_days?: string[] | null
          name?: string
          schedule_end_date?: string | null
          schedule_start_date?: string | null
          start_time?: string | null
          subject?: string | null
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classrooms_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      club_join_requests: {
        Row: {
          club_id: string
          id: string
          requested_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          id?: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id: string
        }
        Update: {
          club_id?: string
          id?: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "club_join_requests_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_join_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_join_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      club_members: {
        Row: {
          club_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          club_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "club_members_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      club_posts: {
        Row: {
          club_id: string
          content: string | null
          created_at: string
          created_by: string
          event_date: string | null
          event_time: string | null
          id: string
          post_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          content?: string | null
          created_at?: string
          created_by: string
          event_date?: string | null
          event_time?: string | null
          id?: string
          post_type: string
          title: string
        }
        Update: {
          club_id?: string
          content?: string | null
          created_at?: string
          created_by?: string
          event_date?: string | null
          event_time?: string | null
          id?: string
          post_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "club_posts_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_posts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clubs: {
        Row: {
          created_at: string
          description: string | null
          end_time: string | null
          id: string
          location: string | null
          meeting_days: string[] | null
          name: string
          owner_id: string
          schedule_end_date: string | null
          schedule_start_date: string | null
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          location?: string | null
          meeting_days?: string[] | null
          name: string
          owner_id: string
          schedule_end_date?: string | null
          schedule_start_date?: string | null
          start_time?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          location?: string | null
          meeting_days?: string[] | null
          name?: string
          owner_id?: string
          schedule_end_date?: string | null
          schedule_start_date?: string | null
          start_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clubs_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cold_storage_backups: {
        Row: {
          backup_name: string
          backup_size_bytes: number
          backup_timestamp: string
          backup_type: string
          created_at: string
          created_by: string | null
          encryption_method: string
          id: string
          metadata: Json | null
          record_count: number
          status: string
          storage_location: string
          storage_provider: string
          tables_included: string[]
        }
        ComputedFields: never
        Insert: {
          backup_name: string
          backup_size_bytes: number
          backup_timestamp?: string
          backup_type?: string
          created_at?: string
          created_by?: string | null
          encryption_method?: string
          id?: string
          metadata?: Json | null
          record_count: number
          status?: string
          storage_location: string
          storage_provider?: string
          tables_included: string[]
        }
        Update: {
          backup_name?: string
          backup_size_bytes?: number
          backup_timestamp?: string
          backup_type?: string
          created_at?: string
          created_by?: string | null
          encryption_method?: string
          id?: string
          metadata?: Json | null
          record_count?: number
          status?: string
          storage_location?: string
          storage_provider?: string
          tables_included?: string[]
        }
        Relationships: []
      }
      curriculum_anchors: {
        Row: {
          anchor_meta: Json | null
          canonical_phonemes: NonNullable<Json>
          created_at: string
          difficulty: string
          grade: number
          id: string
          word: string
        }
        ComputedFields: never
        Insert: {
          anchor_meta?: Json | null
          canonical_phonemes: NonNullable<Json>
          created_at?: string
          difficulty: string
          grade: number
          id?: string
          word: string
        }
        Update: {
          anchor_meta?: Json | null
          canonical_phonemes?: NonNullable<Json>
          created_at?: string
          difficulty?: string
          grade?: number
          id?: string
          word?: string
        }
        Relationships: []
      }
      custom_level_stories: {
        Row: {
          author_id: string
          author_role: string
          body: string
          castle_band: string | null
          classroom_id: string | null
          created_at: string
          id: string
          level_id: string | null
          target_kind: string
          title: string
          updated_at: string
          world_id: number | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          author_role: string
          body: string
          castle_band?: string | null
          classroom_id?: string | null
          created_at?: string
          id?: string
          level_id?: string | null
          target_kind: string
          title: string
          updated_at?: string
          world_id?: number | null
        }
        Update: {
          author_id?: string
          author_role?: string
          body?: string
          castle_band?: string | null
          classroom_id?: string | null
          created_at?: string
          id?: string
          level_id?: string | null
          target_kind?: string
          title?: string
          updated_at?: string
          world_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "custom_level_stories_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_login_rewards: {
        Row: {
          bonus_reward: Json | null
          claimed_at: string
          created_at: string
          id: string
          login_date: string
          reward_gold: number
          reward_xp: number
          streak_day: number
          student_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_reward?: Json | null
          claimed_at?: string
          created_at?: string
          id?: string
          login_date?: string
          reward_gold?: number
          reward_xp?: number
          streak_day?: number
          student_id: string
        }
        Update: {
          bonus_reward?: Json | null
          claimed_at?: string
          created_at?: string
          id?: string
          login_date?: string
          reward_gold?: number
          reward_xp?: number
          streak_day?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_login_rewards_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      data_deletion_requests: {
        Row: {
          completed_at: string | null
          id: string
          parent_id: string
          reason: string
          requested_at: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["deletion_request_status"]
          student_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          parent_id: string
          reason: string
          requested_at?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["deletion_request_status"]
          student_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          parent_id?: string
          reason?: string
          requested_at?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["deletion_request_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_deletion_requests_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "data_deletion_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "data_deletion_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      data_export_requests: {
        Row: {
          completed_at: string | null
          created_at: string
          error_message: string | null
          file_expires_at: string | null
          file_path: string | null
          id: string
          requester_id: string
          requester_role: string
          scope: string
          status: string
          subject_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          file_expires_at?: string | null
          file_path?: string | null
          id?: string
          requester_id: string
          requester_role: string
          scope?: string
          status?: string
          subject_user_id: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          file_expires_at?: string | null
          file_path?: string | null
          id?: string
          requester_id?: string
          requester_role?: string
          scope?: string
          status?: string
          subject_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      data_restoration_requests: {
        Row: {
          backup_id: string
          backup_name: string
          backup_timestamp: string
          contact_email: string
          contact_phone: string | null
          created_at: string
          id: string
          metadata: Json | null
          reason: string
          requested_at: string
          requested_by: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school_name: string | null
          status: string
          tables_requested: string[] | null
          updated_at: string
          urgency: string
        }
        ComputedFields: never
        Insert: {
          backup_id: string
          backup_name: string
          backup_timestamp: string
          contact_email: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          reason: string
          requested_at?: string
          requested_by: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_name?: string | null
          status?: string
          tables_requested?: string[] | null
          updated_at?: string
          urgency: string
        }
        Update: {
          backup_id?: string
          backup_name?: string
          backup_timestamp?: string
          contact_email?: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          reason?: string
          requested_at?: string
          requested_by?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_name?: string | null
          status?: string
          tables_requested?: string[] | null
          updated_at?: string
          urgency?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_restoration_requests_backup_id_fkey"
            columns: ["backup_id"]
            isOneToOne: false
            referencedRelation: "cold_storage_backups"
            referencedColumns: ["id"]
          },
        ]
      }
      discussion_posts: {
        Row: {
          author_id: string
          content: string
          created_at: string | null
          id: string
          parent_id: string | null
          topic_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string | null
          id?: string
          parent_id?: string | null
          topic_id: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string | null
          id?: string
          parent_id?: string | null
          topic_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discussion_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discussion_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "discussion_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discussion_posts_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "discussion_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      discussion_topics: {
        Row: {
          classroom_id: string
          created_at: string | null
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          is_locked: boolean | null
          is_pinned: boolean | null
          is_posted: boolean
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string | null
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          is_posted?: boolean
          title: string
          updated_at?: string | null
        }
        Update: {
          classroom_id?: string
          created_at?: string | null
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          is_posted?: boolean
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discussion_topics_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discussion_topics_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      district_admins: {
        Row: {
          created_at: string
          district_name: string
          email: string
          full_name: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          district_name: string
          email: string
          full_name: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          district_name?: string
          email?: string
          full_name?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      district_managers: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      districts: {
        Row: {
          created_at: string
          district_code: string
          email_domains: string[]
          id: string
          is_visible: boolean
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          name: string
          primary_contact_email: string | null
          slug: string
          subscription_tier: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          district_code: string
          email_domains?: string[]
          id?: string
          is_visible?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          primary_contact_email?: string | null
          slug: string
          subscription_tier?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          district_code?: string
          email_domains?: string[]
          id?: string
          is_visible?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          primary_contact_email?: string | null
          slug?: string
          subscription_tier?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      drill_attendance: {
        Row: {
          classroom_id: string
          drill_session_id: string
          escalation_acknowledged_at: string | null
          escalation_acknowledged_by: string | null
          escalation_level: number | null
          escalation_started_at: string | null
          id: string
          location_notes: string | null
          marked_at: string | null
          marked_by: string | null
          parent_notified: boolean | null
          resolution_notes: string | null
          resolved_at: string | null
          status: string
          student_checked_in: boolean | null
          student_checkin_at: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          drill_session_id: string
          escalation_acknowledged_at?: string | null
          escalation_acknowledged_by?: string | null
          escalation_level?: number | null
          escalation_started_at?: string | null
          id?: string
          location_notes?: string | null
          marked_at?: string | null
          marked_by?: string | null
          parent_notified?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
          student_checked_in?: boolean | null
          student_checkin_at?: string | null
          student_id: string
        }
        Update: {
          classroom_id?: string
          drill_session_id?: string
          escalation_acknowledged_at?: string | null
          escalation_acknowledged_by?: string | null
          escalation_level?: number | null
          escalation_started_at?: string | null
          id?: string
          location_notes?: string | null
          marked_at?: string | null
          marked_by?: string | null
          parent_notified?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
          student_checked_in?: boolean | null
          student_checkin_at?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "drill_attendance_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_attendance_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_attendance_escalation_acknowledged_by_fkey"
            columns: ["escalation_acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_attendance_marked_by_fkey"
            columns: ["marked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      drill_sessions: {
        Row: {
          all_clear_at: string | null
          all_clear_by: string | null
          announced_at: string | null
          classroom_id: string | null
          created_by: string
          drill_type: string
          ended_at: string | null
          id: string
          is_real_emergency: boolean | null
          notes: string | null
          scheduled_for: string | null
          school_drill_id: string | null
          school_id: string | null
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          all_clear_at?: string | null
          all_clear_by?: string | null
          announced_at?: string | null
          classroom_id?: string | null
          created_by: string
          drill_type: string
          ended_at?: string | null
          id?: string
          is_real_emergency?: boolean | null
          notes?: string | null
          scheduled_for?: string | null
          school_drill_id?: string | null
          school_id?: string | null
          started_at?: string | null
          status?: string
        }
        Update: {
          all_clear_at?: string | null
          all_clear_by?: string | null
          announced_at?: string | null
          classroom_id?: string | null
          created_by?: string
          drill_type?: string
          ended_at?: string | null
          id?: string
          is_real_emergency?: boolean | null
          notes?: string | null
          scheduled_for?: string | null
          school_drill_id?: string | null
          school_id?: string | null
          started_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "drill_sessions_all_clear_by_fkey"
            columns: ["all_clear_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_sessions_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_sessions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_sessions_school_drill_id_fkey"
            columns: ["school_drill_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_sessions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "drill_sessions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "drill_sessions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      drill_visitor_attendance: {
        Row: {
          created_at: string
          drill_session_id: string
          id: string
          location_notes: string | null
          marked_at: string | null
          marked_by: string | null
          status: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drill_session_id: string
          id?: string
          location_notes?: string | null
          marked_at?: string | null
          marked_by?: string | null
          status?: string
          visitor_id: string
        }
        Update: {
          created_at?: string
          drill_session_id?: string
          id?: string
          location_notes?: string | null
          marked_at?: string | null
          marked_by?: string | null
          status?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "drill_visitor_attendance_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_visitor_attendance_marked_by_fkey"
            columns: ["marked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drill_visitor_attendance_visitor_id_fkey"
            columns: ["visitor_id"]
            isOneToOne: false
            referencedRelation: "visitors"
            referencedColumns: ["id"]
          },
        ]
      }
      duel_stats: {
        Row: {
          best_win_streak: number | null
          created_at: string | null
          current_win_streak: number | null
          draws: number | null
          id: string
          losses: number | null
          student_id: string
          total_duels: number | null
          total_gold_from_duels: number | null
          total_xp_from_duels: number | null
          updated_at: string | null
          wins: number | null
        }
        ComputedFields: never
        Insert: {
          best_win_streak?: number | null
          created_at?: string | null
          current_win_streak?: number | null
          draws?: number | null
          id?: string
          losses?: number | null
          student_id: string
          total_duels?: number | null
          total_gold_from_duels?: number | null
          total_xp_from_duels?: number | null
          updated_at?: string | null
          wins?: number | null
        }
        Update: {
          best_win_streak?: number | null
          created_at?: string | null
          current_win_streak?: number | null
          draws?: number | null
          id?: string
          losses?: number | null
          student_id?: string
          total_duels?: number | null
          total_gold_from_duels?: number | null
          total_xp_from_duels?: number | null
          updated_at?: string | null
          wins?: number | null
        }
        Relationships: []
      }
      email_failures: {
        Row: {
          attempted_at: string
          error_code: string | null
          error_message: string | null
          from_address: string | null
          function_name: string | null
          id: string
          payload_summary: Json | null
          recipient_email: string
          retry_count: number
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          error_code?: string | null
          error_message?: string | null
          from_address?: string | null
          function_name?: string | null
          id?: string
          payload_summary?: Json | null
          recipient_email: string
          retry_count?: number
          subject?: string | null
        }
        Update: {
          attempted_at?: string
          error_code?: string | null
          error_message?: string | null
          from_address?: string | null
          function_name?: string | null
          id?: string
          payload_summary?: Json | null
          recipient_email?: string
          retry_count?: number
          subject?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      emergency_contacts: {
        Row: {
          created_at: string
          custom_relationship: string | null
          id: string
          name: string
          phone_number: string
          relationship: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_relationship?: string | null
          id?: string
          name: string
          phone_number: string
          relationship: string
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          custom_relationship?: string | null
          id?: string
          name?: string
          phone_number?: string
          relationship?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      escalation_notifications: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          drill_attendance_id: string | null
          drill_session_id: string | null
          escalation_level: number
          id: string
          message: string
          notification_channel: string
          response_notes: string | null
          sent_at: string
          student_id: string | null
          target_role: string
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          drill_attendance_id?: string | null
          drill_session_id?: string | null
          escalation_level: number
          id?: string
          message: string
          notification_channel: string
          response_notes?: string | null
          sent_at?: string
          student_id?: string | null
          target_role: string
          target_user_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          drill_attendance_id?: string | null
          drill_session_id?: string | null
          escalation_level?: number
          id?: string
          message?: string
          notification_channel?: string
          response_notes?: string | null
          sent_at?: string
          student_id?: string | null
          target_role?: string
          target_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "escalation_notifications_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escalation_notifications_drill_attendance_id_fkey"
            columns: ["drill_attendance_id"]
            isOneToOne: false
            referencedRelation: "drill_attendance"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escalation_notifications_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escalation_notifications_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escalation_notifications_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      escalation_rules: {
        Row: {
          created_at: string
          escalation_level: number
          id: string
          is_active: boolean
          message_template: string
          notification_channels: string[]
          role_target: string
          school_id: string | null
          sla_seconds: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          escalation_level: number
          id?: string
          is_active?: boolean
          message_template: string
          notification_channels?: string[]
          role_target: string
          school_id?: string | null
          sla_seconds: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          escalation_level?: number
          id?: string
          is_active?: boolean
          message_template?: string
          notification_channels?: string[]
          role_target?: string
          school_id?: string | null
          sla_seconds?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "escalation_rules_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "escalation_rules_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "escalation_rules_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      events: {
        Row: {
          attachments: Json | null
          category: Database["public"]["Enums"]["event_category"]
          classroom_id: string | null
          created_at: string | null
          description: string | null
          end_time: string
          event_date: string
          id: string
          is_posted: boolean | null
          is_repeating: boolean | null
          location: string | null
          repeat_days: string[] | null
          repeat_end_date: string | null
          start_time: string
          teacher_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          category?: Database["public"]["Enums"]["event_category"]
          classroom_id?: string | null
          created_at?: string | null
          description?: string | null
          end_time: string
          event_date: string
          id?: string
          is_posted?: boolean | null
          is_repeating?: boolean | null
          location?: string | null
          repeat_days?: string[] | null
          repeat_end_date?: string | null
          start_time: string
          teacher_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          attachments?: Json | null
          category?: Database["public"]["Enums"]["event_category"]
          classroom_id?: string | null
          created_at?: string | null
          description?: string | null
          end_time?: string
          event_date?: string
          id?: string
          is_posted?: boolean | null
          is_repeating?: boolean | null
          location?: string | null
          repeat_days?: string[] | null
          repeat_end_date?: string | null
          start_time?: string
          teacher_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcard_sets: {
        Row: {
          classroom_id: string
          created_at: string
          created_by: string
          description: string | null
          flashcards: NonNullable<Json>
          id: string
          is_posted: boolean
          question_group_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          created_by: string
          description?: string | null
          flashcards?: NonNullable<Json>
          id?: string
          is_posted?: boolean
          question_group_id: string
          title: string
          updated_at?: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          flashcards?: NonNullable<Json>
          id?: string
          is_posted?: boolean
          question_group_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_sets_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flashcard_sets_question_group_id_fkey"
            columns: ["question_group_id"]
            isOneToOne: false
            referencedRelation: "question_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      game_answers: {
        Row: {
          answer_text: string
          created_at: string
          game_round_id: string
          id: string
          player_id: string
          response_time_ms: number | null
          was_correct: boolean
        }
        ComputedFields: never
        Insert: {
          answer_text: string
          created_at?: string
          game_round_id: string
          id?: string
          player_id: string
          response_time_ms?: number | null
          was_correct: boolean
        }
        Update: {
          answer_text?: string
          created_at?: string
          game_round_id?: string
          id?: string
          player_id?: string
          response_time_ms?: number | null
          was_correct?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "game_answers_game_round_id_fkey"
            columns: ["game_round_id"]
            isOneToOne: false
            referencedRelation: "game_rounds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_answers_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_players: {
        Row: {
          game_id: string
          id: string
          is_winner: boolean | null
          player_id: string
          score: number | null
        }
        ComputedFields: never
        Insert: {
          game_id: string
          id?: string
          is_winner?: boolean | null
          player_id: string
          score?: number | null
        }
        Update: {
          game_id?: string
          id?: string
          is_winner?: boolean | null
          player_id?: string
          score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "game_players_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_players_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_rounds: {
        Row: {
          created_at: string
          game_id: string
          id: string
          question_id: string
          round_number: number
          winner_player_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_id: string
          id?: string
          question_id: string
          round_number: number
          winner_player_id?: string | null
        }
        Update: {
          created_at?: string
          game_id?: string
          id?: string
          question_id?: string
          round_number?: number
          winner_player_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_rounds_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_rounds_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_rounds_winner_player_id_fkey"
            columns: ["winner_player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          classroom_id: string
          created_at: string
          ended_at: string | null
          id: string
          started_at: string | null
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string | null
          status?: string
          type: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string | null
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "games_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      group_chat_messages: {
        Row: {
          created_at: string | null
          group_id: string
          id: string
          message: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          group_id: string
          id?: string
          message: string
          student_id: string
        }
        Update: {
          created_at?: string | null
          group_id?: string
          id?: string
          message?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_chat_messages_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "assignment_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_standards: {
        Row: {
          category: string
          code: string
          created_at: string
          description: string
          grade: number
          id: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          category: string
          code: string
          created_at?: string
          description: string
          grade: number
          id?: string
          subject: string
        }
        Update: {
          category?: string
          code?: string
          created_at?: string
          description?: string
          grade?: number
          id?: string
          subject?: string
        }
        Relationships: []
      }
      match_events: {
        Row: {
          answer_deadline: string | null
          answer_text: string | null
          answered_by_tournament_player_id: string | null
          buzz_at: string | null
          buzz_owner_tournament_player_id: string | null
          correct: boolean | null
          created_at: string
          id: string
          match_id: string
          question_id: string
          resolved_at: string | null
          seq: number
          shown_at: string | null
        }
        ComputedFields: never
        Insert: {
          answer_deadline?: string | null
          answer_text?: string | null
          answered_by_tournament_player_id?: string | null
          buzz_at?: string | null
          buzz_owner_tournament_player_id?: string | null
          correct?: boolean | null
          created_at?: string
          id?: string
          match_id: string
          question_id: string
          resolved_at?: string | null
          seq: number
          shown_at?: string | null
        }
        Update: {
          answer_deadline?: string | null
          answer_text?: string | null
          answered_by_tournament_player_id?: string | null
          buzz_at?: string | null
          buzz_owner_tournament_player_id?: string | null
          correct?: boolean | null
          created_at?: string
          id?: string
          match_id?: string
          question_id?: string
          resolved_at?: string | null
          seq?: number
          shown_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_events_answered_by_tournament_player_id_fkey"
            columns: ["answered_by_tournament_player_id"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_events_buzz_owner_tournament_player_id_fkey"
            columns: ["buzz_owner_tournament_player_id"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_events_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_events_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      match_state: {
        Row: {
          accepting_buzz: boolean
          current_seq: number
          match_id: string
          round_ends_at: string | null
          round_starts_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepting_buzz?: boolean
          current_seq?: number
          match_id: string
          round_ends_at?: string | null
          round_starts_at?: string | null
          updated_at?: string
        }
        Update: {
          accepting_buzz?: boolean
          current_seq?: number
          match_id?: string
          round_ends_at?: string | null
          round_starts_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_state_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: true
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      matches: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          player_a: string
          player_b: string
          round: number
          score_a: number
          score_b: number
          started_at: string | null
          status: Database["public"]["Enums"]["match_status"]
          tournament_id: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          player_a: string
          player_b: string
          round: number
          score_a?: number
          score_b?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          tournament_id: string
          winner_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          player_a?: string
          player_b?: string
          round?: number
          score_a?: number
          score_b?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          tournament_id?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "matches_player_a_fkey"
            columns: ["player_a"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_player_b_fkey"
            columns: ["player_b"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "tournament_players"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_bookings: {
        Row: {
          booking_date: string
          created_at: string
          end_time: string
          id: string
          meeting_reason: string | null
          office_hours_id: string
          parent_event_id: string | null
          parent_id: string
          start_time: string
          status: string
          student_id: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_date: string
          created_at?: string
          end_time: string
          id?: string
          meeting_reason?: string | null
          office_hours_id: string
          parent_event_id?: string | null
          parent_id: string
          start_time: string
          status?: string
          student_id: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          booking_date?: string
          created_at?: string
          end_time?: string
          id?: string
          meeting_reason?: string | null
          office_hours_id?: string
          parent_event_id?: string | null
          parent_id?: string
          start_time?: string
          status?: string
          student_id?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_bookings_office_hours_id_fkey"
            columns: ["office_hours_id"]
            isOneToOne: false
            referencedRelation: "teacher_office_hours"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_bookings_parent_event_id_fkey"
            columns: ["parent_event_id"]
            isOneToOne: false
            referencedRelation: "parent_student_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_bookings_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_bookings_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_bookings_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          is_for_parent: boolean
          template_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_for_parent: boolean
          template_type: string
          title: string
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_for_parent?: boolean
          template_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ml_model_weights: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          metadata: Json | null
          model_type: string
          model_version: number
          training_examples_count: number
          updated_at: string
          weights: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: Json | null
          model_type: string
          model_version?: number
          training_examples_count?: number
          updated_at?: string
          weights: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: Json | null
          model_type?: string
          model_version?: number
          training_examples_count?: number
          updated_at?: string
          weights?: NonNullable<Json>
        }
        Relationships: []
      }
      ml_training_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          job_type: string
          model_version_created: number | null
          started_at: string | null
          status: string
          training_data_count: number | null
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_type: string
          model_version_created?: number | null
          started_at?: string | null
          status?: string
          training_data_count?: number | null
          triggered_by?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_type?: string
          model_version_created?: number | null
          started_at?: string | null
          status?: string
          training_data_count?: number | null
          triggered_by?: string | null
        }
        Relationships: []
      }
      multiplayer_rooms: {
        Row: {
          created_at: string
          enemy_type: string | null
          expires_at: string
          game_state: NonNullable<Json>
          grade_mode: string
          guest_id: string | null
          guest_name: string
          host_id: string
          host_name: string
          id: string
          mode: string
          room_code: string
          status: string
          story_passage: string
          story_title: string
          updated_at: string
          world_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enemy_type?: string | null
          expires_at?: string
          game_state?: NonNullable<Json>
          grade_mode?: string
          guest_id?: string | null
          guest_name?: string
          host_id: string
          host_name?: string
          id?: string
          mode?: string
          room_code: string
          status?: string
          story_passage?: string
          story_title?: string
          updated_at?: string
          world_number?: number
        }
        Update: {
          created_at?: string
          enemy_type?: string | null
          expires_at?: string
          game_state?: NonNullable<Json>
          grade_mode?: string
          guest_id?: string | null
          guest_name?: string
          host_id?: string
          host_name?: string
          id?: string
          mode?: string
          room_code?: string
          status?: string
          story_passage?: string
          story_title?: string
          updated_at?: string
          world_number?: number
        }
        Relationships: []
      }
      parent_access_requests: {
        Row: {
          admin_id: string | null
          approval_type: string | null
          classroom_id: string | null
          created_at: string
          id: string
          message: string | null
          parent_id: string
          parent_notified: boolean
          resolved_at: string | null
          status: string
          student_id: string
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          approval_type?: string | null
          classroom_id?: string | null
          created_at?: string
          id?: string
          message?: string | null
          parent_id: string
          parent_notified?: boolean
          resolved_at?: string | null
          status?: string
          student_id: string
          teacher_id?: string | null
        }
        Update: {
          admin_id?: string | null
          approval_type?: string | null
          classroom_id?: string | null
          created_at?: string
          id?: string
          message?: string | null
          parent_id?: string
          parent_notified?: boolean
          resolved_at?: string | null
          status?: string
          student_id?: string
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_access_requests_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_access_requests_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_accounts: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      parent_consents: {
        Row: {
          assignment_data_consent: boolean
          aura_recording_consent: boolean
          consent_date: string
          created_at: string
          id: string
          parent_id: string
          student_id: string
          third_party_sharing_consent: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_data_consent?: boolean
          aura_recording_consent?: boolean
          consent_date?: string
          created_at?: string
          id?: string
          parent_id: string
          student_id: string
          third_party_sharing_consent?: boolean
          updated_at?: string
        }
        Update: {
          assignment_data_consent?: boolean
          aura_recording_consent?: boolean
          consent_date?: string
          created_at?: string
          id?: string
          parent_id?: string
          student_id?: string
          third_party_sharing_consent?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      parent_drill_responses: {
        Row: {
          created_at: string
          drill_session_id: string
          id: string
          notes: string | null
          parent_id: string
          response_type: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drill_session_id: string
          id?: string
          notes?: string | null
          parent_id: string
          response_type: string
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          drill_session_id?: string
          id?: string
          notes?: string | null
          parent_id?: string
          response_type?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_drill_responses_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_drill_responses_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_drill_responses_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_notification_preferences: {
        Row: {
          created_at: string | null
          email_enabled: boolean | null
          id: string
          in_app_enabled: boolean | null
          notification_days_before: number | null
          notify_assignments: boolean | null
          notify_events: boolean | null
          notify_tests: boolean | null
          parent_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email_enabled?: boolean | null
          id?: string
          in_app_enabled?: boolean | null
          notification_days_before?: number | null
          notify_assignments?: boolean | null
          notify_events?: boolean | null
          notify_tests?: boolean | null
          parent_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email_enabled?: boolean | null
          id?: string
          in_app_enabled?: boolean | null
          notification_days_before?: number | null
          notify_assignments?: boolean | null
          notify_events?: boolean | null
          notify_tests?: boolean | null
          parent_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_notification_preferences_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: true
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_notifications: {
        Row: {
          child_id: string
          classroom_name: string | null
          created_at: string | null
          event_date: string
          id: string
          item_description: string | null
          item_id: string
          item_title: string
          item_type: string
          parent_id: string
          read: boolean | null
        }
        ComputedFields: never
        Insert: {
          child_id: string
          classroom_name?: string | null
          created_at?: string | null
          event_date: string
          id?: string
          item_description?: string | null
          item_id: string
          item_title: string
          item_type: string
          parent_id: string
          read?: boolean | null
        }
        Update: {
          child_id?: string
          classroom_name?: string | null
          created_at?: string | null
          event_date?: string
          id?: string
          item_description?: string | null
          item_id?: string
          item_title?: string
          item_type?: string
          parent_id?: string
          read?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_notifications_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_personal_events: {
        Row: {
          created_at: string | null
          description: string | null
          end_time: string | null
          event_date: string
          id: string
          location: string | null
          parent_id: string
          start_time: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_date: string
          id?: string
          location?: string | null
          parent_id: string
          start_time?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_date?: string
          id?: string
          location?: string | null
          parent_id?: string
          start_time?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_personal_events_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_phoneme_reports: {
        Row: {
          classroom_id: string
          created_at: string
          id: string
          message: string | null
          parent_id: string
          phoneme_data: NonNullable<Json>
          read_at: string | null
          sent_at: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          id?: string
          message?: string | null
          parent_id: string
          phoneme_data: NonNullable<Json>
          read_at?: string | null
          sent_at?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          id?: string
          message?: string | null
          parent_id?: string
          phoneme_data?: NonNullable<Json>
          read_at?: string | null
          sent_at?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_phoneme_reports_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_phoneme_reports_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_phoneme_reports_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_phoneme_reports_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_stories: {
        Row: {
          category: string
          cover_gradient: string | null
          created_at: string | null
          description: string | null
          for_student_id: string
          grade_level: number
          id: string
          is_active: boolean | null
          passage_text: string
          reading_time_minutes: number | null
          source_note: string | null
          submitted_by: string
          title: string
          updated_at: string | null
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          cover_gradient?: string | null
          created_at?: string | null
          description?: string | null
          for_student_id: string
          grade_level: number
          id?: string
          is_active?: boolean | null
          passage_text: string
          reading_time_minutes?: number | null
          source_note?: string | null
          submitted_by: string
          title: string
          updated_at?: string | null
          word_count?: number | null
        }
        Update: {
          category?: string
          cover_gradient?: string | null
          created_at?: string | null
          description?: string | null
          for_student_id?: string
          grade_level?: number
          id?: string
          is_active?: boolean | null
          passage_text?: string
          reading_time_minutes?: number | null
          source_note?: string | null
          submitted_by?: string
          title?: string
          updated_at?: string | null
          word_count?: number | null
        }
        Relationships: []
      }
      parent_student_events: {
        Row: {
          created_at: string | null
          description: string | null
          end_time: string | null
          event_date: string
          id: string
          is_parent_only: boolean
          location: string | null
          parent_id: string
          start_time: string | null
          student_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_date: string
          id?: string
          is_parent_only?: boolean
          location?: string | null
          parent_id: string
          start_time?: string | null
          student_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_date?: string
          id?: string
          is_parent_only?: boolean
          location?: string | null
          parent_id?: string
          start_time?: string | null
          student_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_student_events_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_student_events_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_student_links: {
        Row: {
          approved: boolean
          approved_at: string | null
          approved_by: string | null
          id: string
          notify_on_recess_return: boolean | null
          parent_id: string
          requested_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          id?: string
          notify_on_recess_return?: boolean | null
          parent_id: string
          requested_at?: string
          student_id: string
        }
        Update: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          id?: string
          notify_on_recess_return?: boolean | null
          parent_id?: string
          requested_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_student_links_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_teacher_messages: {
        Row: {
          created_at: string | null
          id: string
          is_from_parent: boolean
          is_read: boolean | null
          message_text: string
          message_type: string
          parent_id: string
          student_id: string
          subject: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_from_parent: boolean
          is_read?: boolean | null
          message_text: string
          message_type: string
          parent_id: string
          student_id: string
          subject: string
          teacher_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_from_parent?: boolean
          is_read?: boolean | null
          message_text?: string
          message_type?: string
          parent_id?: string
          student_id?: string
          subject?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_teacher_messages_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_teacher_messages_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_teacher_requests: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          rejection_reason: string | null
          requested_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          rejection_reason?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          rejection_reason?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      phonics_foundations_progress: {
        Row: {
          accuracy_percent: number
          created_at: string
          id: string
          mastered_at: string
          stage_id: string
          student_id: string
          updated_at: string
          words_attempted: number
          words_correct: number
        }
        ComputedFields: never
        Insert: {
          accuracy_percent?: number
          created_at?: string
          id?: string
          mastered_at?: string
          stage_id: string
          student_id: string
          updated_at?: string
          words_attempted?: number
          words_correct?: number
        }
        Update: {
          accuracy_percent?: number
          created_at?: string
          id?: string
          mastered_at?: string
          stage_id?: string
          student_id?: string
          updated_at?: string
          words_attempted?: number
          words_correct?: number
        }
        Relationships: [
          {
            foreignKeyName: "phonics_foundations_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_agreements: {
        Row: {
          activated_at: string | null
          contact_email: string | null
          contact_name: string | null
          contact_role: string | null
          created_at: string
          created_by: string | null
          district_id: string | null
          dpa_url: string | null
          expires_at: string | null
          id: string
          msa_url: string | null
          notes: string | null
          ny_2d_addendum_url: string | null
          privacy_summary_url: string | null
          school_id: string | null
          sent_at: string | null
          signed_at: string | null
          status: Database["public"]["Enums"]["pilot_agreement_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_role?: string | null
          created_at?: string
          created_by?: string | null
          district_id?: string | null
          dpa_url?: string | null
          expires_at?: string | null
          id?: string
          msa_url?: string | null
          notes?: string | null
          ny_2d_addendum_url?: string | null
          privacy_summary_url?: string | null
          school_id?: string | null
          sent_at?: string | null
          signed_at?: string | null
          status?: Database["public"]["Enums"]["pilot_agreement_status"]
          updated_at?: string
        }
        Update: {
          activated_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_role?: string | null
          created_at?: string
          created_by?: string | null
          district_id?: string | null
          dpa_url?: string | null
          expires_at?: string | null
          id?: string
          msa_url?: string | null
          notes?: string | null
          ny_2d_addendum_url?: string | null
          privacy_summary_url?: string | null
          school_id?: string | null
          sent_at?: string | null
          signed_at?: string | null
          status?: Database["public"]["Enums"]["pilot_agreement_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_agreements_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_agreements_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      player_achievements: {
        Row: {
          achievement_category: string
          achievement_id: string
          id: string
          metadata: Json | null
          student_id: string
          unlocked_at: string
        }
        ComputedFields: never
        Insert: {
          achievement_category: string
          achievement_id: string
          id?: string
          metadata?: Json | null
          student_id: string
          unlocked_at?: string
        }
        Update: {
          achievement_category?: string
          achievement_id?: string
          id?: string
          metadata?: Json | null
          student_id?: string
          unlocked_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_achievements_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      player_equipped_items: {
        Row: {
          equipped_at: string
          id: string
          item_id: string
          slot_type: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          equipped_at?: string
          id?: string
          item_id: string
          slot_type: string
          student_id: string
        }
        Update: {
          equipped_at?: string
          id?: string
          item_id?: string
          slot_type?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_equipped_items_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      player_inventory: {
        Row: {
          created_at: string | null
          grade_mode: string
          id: string
          is_equipped: boolean | null
          item_category: string
          item_id: string
          purchased_at: string | null
          quantity: number | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          grade_mode?: string
          id?: string
          is_equipped?: boolean | null
          item_category: string
          item_id: string
          purchased_at?: string | null
          quantity?: number | null
          student_id: string
        }
        Update: {
          created_at?: string | null
          grade_mode?: string
          id?: string
          is_equipped?: boolean | null
          item_category?: string
          item_id?: string
          purchased_at?: string | null
          quantity?: number | null
          student_id?: string
        }
        Relationships: []
      }
      player_loot: {
        Row: {
          acquired_at: string
          dropped_from_boss: string | null
          equipped: boolean
          id: string
          item_id: string
          rarity: string
          slot: string
          stats: NonNullable<Json>
          user_id: string
          world_number: number | null
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          dropped_from_boss?: string | null
          equipped?: boolean
          id?: string
          item_id: string
          rarity: string
          slot: string
          stats?: NonNullable<Json>
          user_id: string
          world_number?: number | null
        }
        Update: {
          acquired_at?: string
          dropped_from_boss?: string | null
          equipped?: boolean
          id?: string
          item_id?: string
          rarity?: string
          slot?: string
          stats?: NonNullable<Json>
          user_id?: string
          world_number?: number | null
        }
        Relationships: []
      }
      player_pets: {
        Row: {
          created_at: string
          experience: number
          grade_mode: string
          id: string
          is_equipped: boolean
          last_fed_at: string | null
          level: number
          pet_name: string | null
          pet_type: string
          student_id: string
          unlocked_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          experience?: number
          grade_mode?: string
          id?: string
          is_equipped?: boolean
          last_fed_at?: string | null
          level?: number
          pet_name?: string | null
          pet_type: string
          student_id: string
          unlocked_at?: string
        }
        Update: {
          created_at?: string
          experience?: number
          grade_mode?: string
          id?: string
          is_equipped?: boolean
          last_fed_at?: string | null
          level?: number
          pet_name?: string | null
          pet_type?: string
          student_id?: string
          unlocked_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_pets_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      player_village_state: {
        Row: {
          created_at: string
          last_village_visit_at: string | null
          owned_item_ids: string[]
          placed_items: NonNullable<Json>
          tokens: number
          unlocked_zone_ids: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_village_visit_at?: string | null
          owned_item_ids?: string[]
          placed_items?: NonNullable<Json>
          tokens?: number
          unlocked_zone_ids?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          last_village_visit_at?: string | null
          owned_item_ids?: string[]
          placed_items?: NonNullable<Json>
          tokens?: number
          unlocked_zone_ids?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      practice_exercises: {
        Row: {
          adaptive_metadata: Json | null
          completed: boolean | null
          completed_at: string | null
          content: string
          created_at: string | null
          difficulty_level: number | null
          effectiveness_score: number | null
          exercise_type: string
          id: string
          phoneme_targets: string[]
          student_id: string
          success_rate: number | null
          transfer_predictions: Json | null
        }
        ComputedFields: never
        Insert: {
          adaptive_metadata?: Json | null
          completed?: boolean | null
          completed_at?: string | null
          content: string
          created_at?: string | null
          difficulty_level?: number | null
          effectiveness_score?: number | null
          exercise_type: string
          id?: string
          phoneme_targets: string[]
          student_id: string
          success_rate?: number | null
          transfer_predictions?: Json | null
        }
        Update: {
          adaptive_metadata?: Json | null
          completed?: boolean | null
          completed_at?: string | null
          content?: string
          created_at?: string | null
          difficulty_level?: number | null
          effectiveness_score?: number | null
          exercise_type?: string
          id?: string
          phoneme_targets?: string[]
          student_id?: string
          success_rate?: number | null
          transfer_predictions?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_exercises_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_level_attempts: {
        Row: {
          grade_mode: string
          id: string
          level_number: number
          started_at: string
          user_id: string
          world_number: number
        }
        ComputedFields: never
        Insert: {
          grade_mode?: string
          id?: string
          level_number: number
          started_at?: string
          user_id: string
          world_number: number
        }
        Update: {
          grade_mode?: string
          id?: string
          level_number?: number
          started_at?: string
          user_id?: string
          world_number?: number
        }
        Relationships: []
      }
      prek_level_audio_clips: {
        Row: {
          anchor_edge: string
          anchor_offset_seconds: number
          anchor_scene_key: string
          created_at: string
          deleted_at: string | null
          display_name: string
          duration_mode: string
          duration_seconds: number | null
          end_anchor_edge: string | null
          end_anchor_offset_seconds: number | null
          end_anchor_scene_key: string | null
          fade_in_seconds: number
          fade_out_seconds: number
          id: string
          level_id: string
          loop_clip: boolean
          manual_crop_end_seconds: number
          manual_crop_start_seconds: number
          pause_on_word_card: boolean
          playback_rate: number
          sort_order: number
          source_kind: string
          source_pre_cut: boolean
          source_trim_end_seconds: number | null
          source_trim_start_seconds: number | null
          storage_path: string
          track_index: number
          trim_end_seconds: number | null
          trim_start_seconds: number
          updated_at: string
          volume: number
        }
        ComputedFields: never
        Insert: {
          anchor_edge?: string
          anchor_offset_seconds?: number
          anchor_scene_key: string
          created_at?: string
          deleted_at?: string | null
          display_name?: string
          duration_mode?: string
          duration_seconds?: number | null
          end_anchor_edge?: string | null
          end_anchor_offset_seconds?: number | null
          end_anchor_scene_key?: string | null
          fade_in_seconds?: number
          fade_out_seconds?: number
          id?: string
          level_id: string
          loop_clip?: boolean
          manual_crop_end_seconds?: number
          manual_crop_start_seconds?: number
          pause_on_word_card?: boolean
          playback_rate?: number
          sort_order?: number
          source_kind?: string
          source_pre_cut?: boolean
          source_trim_end_seconds?: number | null
          source_trim_start_seconds?: number | null
          storage_path: string
          track_index: number
          trim_end_seconds?: number | null
          trim_start_seconds?: number
          updated_at?: string
          volume?: number
        }
        Update: {
          anchor_edge?: string
          anchor_offset_seconds?: number
          anchor_scene_key?: string
          created_at?: string
          deleted_at?: string | null
          display_name?: string
          duration_mode?: string
          duration_seconds?: number | null
          end_anchor_edge?: string | null
          end_anchor_offset_seconds?: number | null
          end_anchor_scene_key?: string | null
          fade_in_seconds?: number
          fade_out_seconds?: number
          id?: string
          level_id?: string
          loop_clip?: boolean
          manual_crop_end_seconds?: number
          manual_crop_start_seconds?: number
          pause_on_word_card?: boolean
          playback_rate?: number
          sort_order?: number
          source_kind?: string
          source_pre_cut?: boolean
          source_trim_end_seconds?: number | null
          source_trim_start_seconds?: number | null
          storage_path?: string
          track_index?: number
          trim_end_seconds?: number | null
          trim_start_seconds?: number
          updated_at?: string
          volume?: number
        }
        Relationships: [
          {
            foreignKeyName: "prek_level_audio_clips_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "prek_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_level_audio_tracks: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          level_id: string
          muted: boolean
          name: string
          track_index: number
          updated_at: string
          volume: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          level_id: string
          muted?: boolean
          name?: string
          track_index: number
          updated_at?: string
          volume?: number
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          level_id?: string
          muted?: boolean
          name?: string
          track_index?: number
          updated_at?: string
          volume?: number
        }
        Relationships: [
          {
            foreignKeyName: "prek_level_audio_tracks_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "prek_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_level_completions: {
        Row: {
          best_score: number
          best_stars: number
          completed_at: string
          correct_words: number
          grade_mode: string
          id: string
          level_number: number
          updated_at: string
          user_id: string
          words_read: number
          world_number: number
        }
        ComputedFields: never
        Insert: {
          best_score?: number
          best_stars?: number
          completed_at?: string
          correct_words?: number
          grade_mode?: string
          id?: string
          level_number: number
          updated_at?: string
          user_id: string
          words_read?: number
          world_number: number
        }
        Update: {
          best_score?: number
          best_stars?: number
          completed_at?: string
          correct_words?: number
          grade_mode?: string
          id?: string
          level_number?: number
          updated_at?: string
          user_id?: string
          words_read?: number
          world_number?: number
        }
        Relationships: []
      }
      prek_level_words: {
        Row: {
          ask_line: string
          category: string | null
          category_level: number | null
          created_at: string
          curriculum_tags: Json | null
          first_trim_in_seconds: number | null
          first_trim_out_seconds: number | null
          first_video_duration_seconds: number | null
          first_video_url: string | null
          hold_poster_url: string | null
          id: string
          level_id: string
          phoneme_tags: string[] | null
          second_trim_in_seconds: number | null
          second_trim_out_seconds: number | null
          second_video_duration_seconds: number | null
          second_video_url: string | null
          sort_order: number
          success_line: string
          updated_at: string
          word: string
          word_hold_seconds: number
        }
        ComputedFields: never
        Insert: {
          ask_line?: string
          category?: string | null
          category_level?: number | null
          created_at?: string
          curriculum_tags?: Json | null
          first_trim_in_seconds?: number | null
          first_trim_out_seconds?: number | null
          first_video_duration_seconds?: number | null
          first_video_url?: string | null
          hold_poster_url?: string | null
          id?: string
          level_id: string
          phoneme_tags?: string[] | null
          second_trim_in_seconds?: number | null
          second_trim_out_seconds?: number | null
          second_video_duration_seconds?: number | null
          second_video_url?: string | null
          sort_order?: number
          success_line?: string
          updated_at?: string
          word: string
          word_hold_seconds?: number
        }
        Update: {
          ask_line?: string
          category?: string | null
          category_level?: number | null
          created_at?: string
          curriculum_tags?: Json | null
          first_trim_in_seconds?: number | null
          first_trim_out_seconds?: number | null
          first_video_duration_seconds?: number | null
          first_video_url?: string | null
          hold_poster_url?: string | null
          id?: string
          level_id?: string
          phoneme_tags?: string[] | null
          second_trim_in_seconds?: number | null
          second_trim_out_seconds?: number | null
          second_video_duration_seconds?: number | null
          second_video_url?: string | null
          sort_order?: number
          success_line?: string
          updated_at?: string
          word?: string
          word_hold_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "prek_level_words_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "prek_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_levels: {
        Row: {
          audio_master_volume: number
          closing_trim_in_seconds: number | null
          closing_trim_out_seconds: number | null
          closing_video_duration_seconds: number | null
          closing_video_url: string | null
          created_at: string
          created_by: string | null
          deprecated_at: string | null
          deprecation_reason: string | null
          description: string
          ending_line: string
          goal: string
          id: string
          is_published: boolean
          level_number: number
          music_audio_paths: NonNullable<Json>
          music_generated_at: string | null
          mute_source_video_audio: boolean
          opening_trim_in_seconds: number | null
          opening_trim_out_seconds: number | null
          opening_video_duration_seconds: number | null
          opening_video_url: string | null
          original_audio_scene_keys: NonNullable<Json>
          redub_audio_paths: NonNullable<Json>
          redub_generated_at: string | null
          redub_isolated_paths: NonNullable<Json>
          redub_similarity_boost: number
          redub_stability: number
          redub_voice_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_credential: string | null
          reviewer_name: string | null
          sort_order: number
          status: Database["public"]["Enums"]["prek_level_status"]
          title: string
          updated_at: string
          world_id: string
        }
        ComputedFields: never
        Insert: {
          audio_master_volume?: number
          closing_trim_in_seconds?: number | null
          closing_trim_out_seconds?: number | null
          closing_video_duration_seconds?: number | null
          closing_video_url?: string | null
          created_at?: string
          created_by?: string | null
          deprecated_at?: string | null
          deprecation_reason?: string | null
          description?: string
          ending_line?: string
          goal?: string
          id?: string
          is_published?: boolean
          level_number: number
          music_audio_paths?: NonNullable<Json>
          music_generated_at?: string | null
          mute_source_video_audio?: boolean
          opening_trim_in_seconds?: number | null
          opening_trim_out_seconds?: number | null
          opening_video_duration_seconds?: number | null
          opening_video_url?: string | null
          original_audio_scene_keys?: NonNullable<Json>
          redub_audio_paths?: NonNullable<Json>
          redub_generated_at?: string | null
          redub_isolated_paths?: NonNullable<Json>
          redub_similarity_boost?: number
          redub_stability?: number
          redub_voice_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_credential?: string | null
          reviewer_name?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["prek_level_status"]
          title: string
          updated_at?: string
          world_id: string
        }
        Update: {
          audio_master_volume?: number
          closing_trim_in_seconds?: number | null
          closing_trim_out_seconds?: number | null
          closing_video_duration_seconds?: number | null
          closing_video_url?: string | null
          created_at?: string
          created_by?: string | null
          deprecated_at?: string | null
          deprecation_reason?: string | null
          description?: string
          ending_line?: string
          goal?: string
          id?: string
          is_published?: boolean
          level_number?: number
          music_audio_paths?: NonNullable<Json>
          music_generated_at?: string | null
          mute_source_video_audio?: boolean
          opening_trim_in_seconds?: number | null
          opening_trim_out_seconds?: number | null
          opening_video_duration_seconds?: number | null
          opening_video_url?: string | null
          original_audio_scene_keys?: NonNullable<Json>
          redub_audio_paths?: NonNullable<Json>
          redub_generated_at?: string | null
          redub_isolated_paths?: NonNullable<Json>
          redub_similarity_boost?: number
          redub_stability?: number
          redub_voice_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_credential?: string | null
          reviewer_name?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["prek_level_status"]
          title?: string
          updated_at?: string
          world_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prek_levels_world_id_fkey"
            columns: ["world_id"]
            isOneToOne: false
            referencedRelation: "prek_worlds"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_redub_jobs: {
        Row: {
          completed: number
          created_at: string
          created_by: string | null
          failed: number
          id: string
          last_error: string | null
          level_id: string
          scene_results: NonNullable<Json>
          status: string
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: number
          created_at?: string
          created_by?: string | null
          failed?: number
          id?: string
          last_error?: string | null
          level_id: string
          scene_results?: NonNullable<Json>
          status?: string
          total?: number
          updated_at?: string
        }
        Update: {
          completed?: number
          created_at?: string
          created_by?: string | null
          failed?: number
          id?: string
          last_error?: string | null
          level_id?: string
          scene_results?: NonNullable<Json>
          status?: string
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prek_redub_jobs_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "prek_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      prek_worlds: {
        Row: {
          created_at: string
          created_by: string | null
          default_redub_voice_id: string | null
          description: string
          difficulty: string
          id: string
          is_published: boolean
          redub_voice_id: string | null
          sort_order: number
          title: string
          topic: string | null
          updated_at: string
          world_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          default_redub_voice_id?: string | null
          description?: string
          difficulty?: string
          id?: string
          is_published?: boolean
          redub_voice_id?: string | null
          sort_order?: number
          title: string
          topic?: string | null
          updated_at?: string
          world_number: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          default_redub_voice_id?: string | null
          description?: string
          difficulty?: string
          id?: string
          is_published?: boolean
          redub_voice_id?: string | null
          sort_order?: number
          title?: string
          topic?: string | null
          updated_at?: string
          world_number?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          default_grade_mode: string
          district_id: string | null
          district_name: string | null
          email: string
          full_name: string
          game_theme: string | null
          id: string
          is_verified: boolean | null
          role: Database["public"]["Enums"]["user_role"]
          school_id: string | null
          signup_domain: string | null
          student_id: string | null
          virtual_meeting_link: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_grade_mode?: string
          district_id?: string | null
          district_name?: string | null
          email: string
          full_name: string
          game_theme?: string | null
          id: string
          is_verified?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          school_id?: string | null
          signup_domain?: string | null
          student_id?: string | null
          virtual_meeting_link?: string | null
        }
        Update: {
          created_at?: string
          default_grade_mode?: string
          district_id?: string | null
          district_name?: string | null
          email?: string
          full_name?: string
          game_theme?: string | null
          id?: string
          is_verified?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          school_id?: string | null
          signup_domain?: string | null
          student_id?: string | null
          virtual_meeting_link?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "profiles_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "profiles_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "profiles_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      public_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string
          grade: number | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name: string
          grade?: number | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          grade?: number | null
          id?: string
          updated_at?: string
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
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pvp_room_events: {
        Row: {
          ability_id: string | null
          actor: string
          created_at: string
          damage: number | null
          event_type: string
          id: number
          message: string | null
          payload: NonNullable<Json>
          rev: number
          room_id: string
          target: string | null
        }
        ComputedFields: never
        Insert: {
          ability_id?: string | null
          actor: string
          created_at?: string
          damage?: number | null
          event_type: string
          id?: number
          message?: string | null
          payload?: NonNullable<Json>
          rev: number
          room_id: string
          target?: string | null
        }
        Update: {
          ability_id?: string | null
          actor?: string
          created_at?: string
          damage?: number | null
          event_type?: string
          id?: number
          message?: string | null
          payload?: NonNullable<Json>
          rev?: number
          room_id?: string
          target?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pvp_room_events_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "multiplayer_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      question_groups: {
        Row: {
          classroom_id: string
          created_at: string
          created_by: string
          description: string | null
          grade: number
          id: string
          subject: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          created_by: string
          description?: string | null
          grade: number
          id?: string
          subject: string
          title: string
          updated_at?: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          grade?: number
          id?: string
          subject?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_groups_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          answer_text: string
          approved: boolean | null
          audio_url: string | null
          classroom_id: string | null
          created_at: string
          created_by: string | null
          difficulty: Database["public"]["Enums"]["difficulty_level"] | null
          distractor_rationale: string | null
          explanation: string | null
          grade: number
          group_id: string | null
          id: string
          image_url: string | null
          metadata: Json | null
          options: Json | null
          question_text: string
          question_type: string | null
          source: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          answer_text: string
          approved?: boolean | null
          audio_url?: string | null
          classroom_id?: string | null
          created_at?: string
          created_by?: string | null
          difficulty?: Database["public"]["Enums"]["difficulty_level"] | null
          distractor_rationale?: string | null
          explanation?: string | null
          grade: number
          group_id?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          options?: Json | null
          question_text: string
          question_type?: string | null
          source?: string | null
          subject: string
        }
        Update: {
          answer_text?: string
          approved?: boolean | null
          audio_url?: string | null
          classroom_id?: string | null
          created_at?: string
          created_by?: string | null
          difficulty?: Database["public"]["Enums"]["difficulty_level"] | null
          distractor_rationale?: string | null
          explanation?: string | null
          grade?: number
          group_id?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          options?: Json | null
          question_text?: string
          question_type?: string | null
          source?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "question_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      r2_migration_log: {
        Row: {
          attempts: number
          bucket: string
          content_type: string | null
          copied_at: string | null
          created_at: string
          error: string | null
          id: string
          path: string
          r2_key: string | null
          size: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          bucket: string
          content_type?: string | null
          copied_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          path: string
          r2_key?: string | null
          size?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          bucket?: string
          content_type?: string | null
          copied_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          path?: string
          r2_key?: string | null
          size?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      r2_migration_status: {
        Row: {
          discovered: number
          finished_at: string | null
          id: number
          last_error: string | null
          started_at: string | null
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          discovered?: number
          finished_at?: string | null
          id?: number
          last_error?: string | null
          started_at?: string | null
          state?: string
          updated_at?: string
        }
        Update: {
          discovered?: number
          finished_at?: string | null
          id?: number
          last_error?: string | null
          started_at?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      reading_achievements: {
        Row: {
          achievement_type: string
          created_at: string
          earned_at: string
          id: string
          metadata: Json | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_type: string
          created_at?: string
          earned_at?: string
          id?: string
          metadata?: Json | null
          student_id: string
        }
        Update: {
          achievement_type?: string
          created_at?: string
          earned_at?: string
          id?: string
          metadata?: Json | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reading_achievements_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reading_duels: {
        Row: {
          challenger_accuracy: number | null
          challenger_best_streak: number | null
          challenger_completed_at: string | null
          challenger_id: string
          challenger_score: number | null
          challenger_time_seconds: number | null
          challenger_words_read: number | null
          classroom_id: string
          created_at: string | null
          expires_at: string | null
          id: string
          opponent_accuracy: number | null
          opponent_best_streak: number | null
          opponent_completed_at: string | null
          opponent_id: string | null
          opponent_score: number | null
          opponent_time_seconds: number | null
          opponent_words_read: number | null
          passage_text: string
          passage_title: string
          passage_word_count: number
          status: string | null
          updated_at: string | null
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          challenger_accuracy?: number | null
          challenger_best_streak?: number | null
          challenger_completed_at?: string | null
          challenger_id: string
          challenger_score?: number | null
          challenger_time_seconds?: number | null
          challenger_words_read?: number | null
          classroom_id: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          opponent_accuracy?: number | null
          opponent_best_streak?: number | null
          opponent_completed_at?: string | null
          opponent_id?: string | null
          opponent_score?: number | null
          opponent_time_seconds?: number | null
          opponent_words_read?: number | null
          passage_text: string
          passage_title: string
          passage_word_count?: number
          status?: string | null
          updated_at?: string | null
          winner_id?: string | null
        }
        Update: {
          challenger_accuracy?: number | null
          challenger_best_streak?: number | null
          challenger_completed_at?: string | null
          challenger_id?: string
          challenger_score?: number | null
          challenger_time_seconds?: number | null
          challenger_words_read?: number | null
          classroom_id?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          opponent_accuracy?: number | null
          opponent_best_streak?: number | null
          opponent_completed_at?: string | null
          opponent_id?: string | null
          opponent_score?: number | null
          opponent_time_seconds?: number | null
          opponent_words_read?: number | null
          passage_text?: string
          passage_title?: string
          passage_word_count?: number
          status?: string | null
          updated_at?: string | null
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reading_duels_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      reading_library: {
        Row: {
          category: string
          cover_gradient: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          difficulty_level: number | null
          grade_level: number
          helped_no_count: number | null
          helped_yes_count: number | null
          id: string
          is_featured: boolean | null
          is_published: boolean | null
          is_system: boolean | null
          passage_text: string
          reading_time_minutes: number | null
          target_phonemes: string[] | null
          thumbs_down_count: number | null
          thumbs_up_count: number | null
          title: string
          total_reads: number | null
          updated_at: string | null
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          cover_gradient?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: number | null
          grade_level: number
          helped_no_count?: number | null
          helped_yes_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          is_system?: boolean | null
          passage_text: string
          reading_time_minutes?: number | null
          target_phonemes?: string[] | null
          thumbs_down_count?: number | null
          thumbs_up_count?: number | null
          title: string
          total_reads?: number | null
          updated_at?: string | null
          word_count?: number | null
        }
        Update: {
          category?: string
          cover_gradient?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: number | null
          grade_level?: number
          helped_no_count?: number | null
          helped_yes_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          is_system?: boolean | null
          passage_text?: string
          reading_time_minutes?: number | null
          target_phonemes?: string[] | null
          thumbs_down_count?: number | null
          thumbs_up_count?: number | null
          title?: string
          total_reads?: number | null
          updated_at?: string | null
          word_count?: number | null
        }
        Relationships: []
      }
      reading_missions: {
        Row: {
          completed_at: string | null
          created_at: string
          current_value: number
          description: string
          expires_at: string | null
          id: string
          mission_type: string
          status: string
          student_id: string
          target_value: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          description: string
          expires_at?: string | null
          id?: string
          mission_type: string
          status?: string
          student_id: string
          target_value: number
          title: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          description?: string
          expires_at?: string | null
          id?: string
          mission_type?: string
          status?: string
          student_id?: string
          target_value?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reading_missions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reading_sessions: {
        Row: {
          accuracy_percent: number
          assignment_id: string | null
          audio_url: string | null
          challenge_level: number | null
          cognitive_load_avg: number | null
          comprehension_score: number | null
          created_at: string | null
          duration_seconds: number
          fluency_level: string | null
          fluency_score: number | null
          grade_mode: string
          id: string
          miscue_analysis: Json | null
          passage_text: string
          phoneme_accuracy: Json | null
          prosody_metrics: Json | null
          reading_mode: string | null
          recommended_difficulty: number | null
          student_id: string
          wcpm: number | null
          words_read: number
          wpm: number
        }
        ComputedFields: never
        Insert: {
          accuracy_percent: number
          assignment_id?: string | null
          audio_url?: string | null
          challenge_level?: number | null
          cognitive_load_avg?: number | null
          comprehension_score?: number | null
          created_at?: string | null
          duration_seconds: number
          fluency_level?: string | null
          fluency_score?: number | null
          grade_mode?: string
          id?: string
          miscue_analysis?: Json | null
          passage_text: string
          phoneme_accuracy?: Json | null
          prosody_metrics?: Json | null
          reading_mode?: string | null
          recommended_difficulty?: number | null
          student_id: string
          wcpm?: number | null
          words_read: number
          wpm: number
        }
        Update: {
          accuracy_percent?: number
          assignment_id?: string | null
          audio_url?: string | null
          challenge_level?: number | null
          cognitive_load_avg?: number | null
          comprehension_score?: number | null
          created_at?: string | null
          duration_seconds?: number
          fluency_level?: string | null
          fluency_score?: number | null
          grade_mode?: string
          id?: string
          miscue_analysis?: Json | null
          passage_text?: string
          phoneme_accuracy?: Json | null
          prosody_metrics?: Json | null
          reading_mode?: string | null
          recommended_difficulty?: number | null
          student_id?: string
          wcpm?: number | null
          words_read?: number
          wpm?: number
        }
        Relationships: [
          {
            foreignKeyName: "reading_sessions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reading_sessions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reading_streaks: {
        Row: {
          created_at: string
          current_streak: number
          id: string
          last_reading_date: string | null
          longest_streak: number
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number
          id?: string
          last_reading_date?: string | null
          longest_streak?: number
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_streak?: number
          id?: string
          last_reading_date?: string | null
          longest_streak?: number
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reading_streaks_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      realtime_practice_sessions: {
        Row: {
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          exercise_id: string | null
          feedback_events: Json | null
          id: string
          realtime_metrics: Json | null
          started_at: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          exercise_id?: string | null
          feedback_events?: Json | null
          id?: string
          realtime_metrics?: Json | null
          started_at?: string
          status?: string
          student_id: string
        }
        Update: {
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          exercise_id?: string | null
          feedback_events?: Json | null
          id?: string
          realtime_metrics?: Json | null
          started_at?: string
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "realtime_practice_sessions_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "practice_exercises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "realtime_practice_sessions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reunification_events: {
        Row: {
          created_at: string | null
          created_by: string | null
          ended_at: string | null
          id: string
          location: string | null
          school_id: string | null
          started_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          ended_at?: string | null
          id?: string
          location?: string | null
          school_id?: string | null
          started_at?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          ended_at?: string | null
          id?: string
          location?: string | null
          school_id?: string | null
          started_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reunification_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reunification_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "reunification_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "reunification_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      risk_alert_notifications: {
        Row: {
          email_status: string
          id: string
          notification_type: string
          parent_id: string | null
          risk_score: number
          sent_at: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          email_status?: string
          id?: string
          notification_type: string
          parent_id?: string | null
          risk_score: number
          sent_at?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          email_status?: string
          id?: string
          notification_type?: string
          parent_id?: string | null
          risk_score?: number
          sent_at?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "risk_alert_notifications_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parent_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      rpg_daily_quests: {
        Row: {
          completed_at: string | null
          created_at: string
          current_count: number
          id: string
          quest_date: string
          quest_type: string
          target_count: number
          user_id: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_count?: number
          id?: string
          quest_date?: string
          quest_type: string
          target_count: number
          user_id: string
          xp_reward?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_count?: number
          id?: string
          quest_date?: string
          quest_type?: string
          target_count?: number
          user_id?: string
          xp_reward?: number
        }
        Relationships: []
      }
      rpg_highlight_cards: {
        Row: {
          created_at: string
          damage_dealt: number
          enemy_id: string
          enemy_name: string | null
          id: string
          perfect_blocks: number
          shareable_slug: string
          stats: NonNullable<Json>
          turns_taken: number
          user_id: string
          world_number: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          damage_dealt?: number
          enemy_id: string
          enemy_name?: string | null
          id?: string
          perfect_blocks?: number
          shareable_slug?: string
          stats?: NonNullable<Json>
          turns_taken?: number
          user_id: string
          world_number?: number | null
        }
        Update: {
          created_at?: string
          damage_dealt?: number
          enemy_id?: string
          enemy_name?: string | null
          id?: string
          perfect_blocks?: number
          shareable_slug?: string
          stats?: NonNullable<Json>
          turns_taken?: number
          user_id?: string
          world_number?: number | null
        }
        Relationships: []
      }
      rpg_loot_drops: {
        Row: {
          boss_id: string
          created_at: string
          id: string
          loot_id: string | null
          rarity: string
          user_id: string
          world_number: number
        }
        ComputedFields: never
        Insert: {
          boss_id: string
          created_at?: string
          id?: string
          loot_id?: string | null
          rarity: string
          user_id: string
          world_number: number
        }
        Update: {
          boss_id?: string
          created_at?: string
          id?: string
          loot_id?: string | null
          rarity?: string
          user_id?: string
          world_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "rpg_loot_drops_loot_id_fkey"
            columns: ["loot_id"]
            isOneToOne: false
            referencedRelation: "player_loot"
            referencedColumns: ["id"]
          },
        ]
      }
      rpg_player_ranks: {
        Row: {
          active_badge: string | null
          active_title: string | null
          losses: number
          rank_points: number
          season_id: string
          tier: string
          updated_at: string
          user_id: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          active_badge?: string | null
          active_title?: string | null
          losses?: number
          rank_points?: number
          season_id: string
          tier?: string
          updated_at?: string
          user_id: string
          wins?: number
        }
        Update: {
          active_badge?: string | null
          active_title?: string | null
          losses?: number
          rank_points?: number
          season_id?: string
          tier?: string
          updated_at?: string
          user_id?: string
          wins?: number
        }
        Relationships: []
      }
      rpg_season_pass: {
        Row: {
          claimed_tiers: number[]
          id: string
          season_id: string
          updated_at: string
          user_id: string
          xp_total: number
        }
        ComputedFields: never
        Insert: {
          claimed_tiers?: number[]
          id?: string
          season_id: string
          updated_at?: string
          user_id: string
          xp_total?: number
        }
        Update: {
          claimed_tiers?: number[]
          id?: string
          season_id?: string
          updated_at?: string
          user_id?: string
          xp_total?: number
        }
        Relationships: []
      }
      rpg_seasons: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          is_active: boolean
          name: string
          starts_at: string
          theme_color: string
          tiers: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at: string
          id: string
          is_active?: boolean
          name: string
          starts_at: string
          theme_color?: string
          tiers?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          is_active?: boolean
          name?: string
          starts_at?: string
          theme_color?: string
          tiers?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      rubric_criteria: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          max_points: number
          name: string
          rubric_id: string
          sequence: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          max_points?: number
          name: string
          rubric_id: string
          sequence?: number
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          max_points?: number
          name?: string
          rubric_id?: string
          sequence?: number
        }
        Relationships: [
          {
            foreignKeyName: "rubric_criteria_rubric_id_fkey"
            columns: ["rubric_id"]
            isOneToOne: false
            referencedRelation: "rubrics"
            referencedColumns: ["id"]
          },
        ]
      }
      rubric_levels: {
        Row: {
          created_at: string | null
          criteria_id: string
          description: string | null
          id: string
          name: string
          points: number
          sequence: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          criteria_id: string
          description?: string | null
          id?: string
          name: string
          points: number
          sequence?: number
        }
        Update: {
          created_at?: string | null
          criteria_id?: string
          description?: string | null
          id?: string
          name?: string
          points?: number
          sequence?: number
        }
        Relationships: [
          {
            foreignKeyName: "rubric_levels_criteria_id_fkey"
            columns: ["criteria_id"]
            isOneToOne: false
            referencedRelation: "rubric_criteria"
            referencedColumns: ["id"]
          },
        ]
      }
      rubric_scores: {
        Row: {
          created_at: string | null
          criteria_id: string
          feedback: string | null
          id: string
          level_id: string | null
          points_awarded: number
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          criteria_id: string
          feedback?: string | null
          id?: string
          level_id?: string | null
          points_awarded?: number
          submission_id: string
        }
        Update: {
          created_at?: string | null
          criteria_id?: string
          feedback?: string | null
          id?: string
          level_id?: string | null
          points_awarded?: number
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rubric_scores_criteria_id_fkey"
            columns: ["criteria_id"]
            isOneToOne: false
            referencedRelation: "rubric_criteria"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rubric_scores_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "rubric_levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rubric_scores_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "assignment_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      rubrics: {
        Row: {
          classroom_id: string
          created_at: string | null
          created_by: string
          description: string | null
          id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string | null
          created_by: string
          description?: string | null
          id?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          classroom_id?: string
          created_at?: string | null
          created_by?: string
          description?: string | null
          id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rubrics_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rubrics_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_alert_acknowledgments: {
        Row: {
          acknowledged_at: string | null
          alert_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          alert_id: string
          id?: string
          user_id: string
        }
        Update: {
          acknowledged_at?: string | null
          alert_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "safety_alert_acknowledgments_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "safety_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_alert_acknowledgments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_alerts: {
        Row: {
          acknowledged_count: number | null
          affects_attendance: boolean | null
          alert_type: string
          authority_source: string | null
          authority_verified: boolean | null
          created_at: string | null
          created_by: string
          district_id: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          message: string
          notify_parents: boolean | null
          notify_students: boolean | null
          notify_teachers: boolean | null
          school_id: string | null
          severity: string
          title: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_count?: number | null
          affects_attendance?: boolean | null
          alert_type: string
          authority_source?: string | null
          authority_verified?: boolean | null
          created_at?: string | null
          created_by: string
          district_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          message: string
          notify_parents?: boolean | null
          notify_students?: boolean | null
          notify_teachers?: boolean | null
          school_id?: string | null
          severity: string
          title: string
        }
        Update: {
          acknowledged_count?: number | null
          affects_attendance?: boolean | null
          alert_type?: string
          authority_source?: string | null
          authority_verified?: boolean | null
          created_at?: string | null
          created_by?: string
          district_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          message?: string
          notify_parents?: boolean | null
          notify_students?: boolean | null
          notify_teachers?: boolean | null
          school_id?: string | null
          severity?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "safety_alerts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_alerts_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "safety_alerts_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "safety_alerts_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "safety_alerts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "safety_alerts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "safety_alerts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      safety_audit_log: {
        Row: {
          alert_id: string | null
          created_at: string
          drill_session_id: string | null
          event_data: NonNullable<Json>
          event_type: string
          id: string
          ip_address: unknown
          prev_hash: string | null
          row_hash: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          created_at?: string
          drill_session_id?: string | null
          event_data?: NonNullable<Json>
          event_type: string
          id?: string
          ip_address?: unknown
          prev_hash?: string | null
          row_hash?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          alert_id?: string | null
          created_at?: string
          drill_session_id?: string | null
          event_data?: NonNullable<Json>
          event_type?: string
          id?: string
          ip_address?: unknown
          prev_hash?: string | null
          row_hash?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "safety_audit_log_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "safety_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_audit_log_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_verification_log: {
        Row: {
          actor_id: string | null
          actor_role: string | null
          classroom_id: string | null
          created_at: string
          drill_session_id: string | null
          event_data: Json | null
          event_hash: string | null
          event_type: string
          id: string
          ip_address: unknown
          previous_hash: string | null
          student_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_role?: string | null
          classroom_id?: string | null
          created_at?: string
          drill_session_id?: string | null
          event_data?: Json | null
          event_hash?: string | null
          event_type: string
          id?: string
          ip_address?: unknown
          previous_hash?: string | null
          student_id?: string | null
          user_agent?: string | null
        }
        Update: {
          actor_id?: string | null
          actor_role?: string | null
          classroom_id?: string | null
          created_at?: string
          drill_session_id?: string | null
          event_data?: Json | null
          event_hash?: string | null
          event_type?: string
          id?: string
          ip_address?: unknown
          previous_hash?: string | null
          student_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "safety_verification_log_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_verification_log_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_verification_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      school_events: {
        Row: {
          blocks_classes: boolean | null
          created_at: string | null
          created_by: string
          description: string | null
          end_time: string | null
          event_date: string
          event_type: Database["public"]["Enums"]["school_event_type"]
          id: string
          start_time: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          blocks_classes?: boolean | null
          created_at?: string | null
          created_by: string
          description?: string | null
          end_time?: string | null
          event_date: string
          event_type: Database["public"]["Enums"]["school_event_type"]
          id?: string
          start_time?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          blocks_classes?: boolean | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          event_type?: Database["public"]["Enums"]["school_event_type"]
          id?: string
          start_time?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      school_resources: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
          school_id: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          school_id: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          school_id?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_resources_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_settings: {
        Row: {
          audio_retention_days: number
          created_at: string
          data_retention_months: number
          disable_session_replay_for_students: boolean
          id: string
          pseudonymize_ai_requests: boolean
          rpg_v2_hooks_enabled: boolean
          school_end_time: string
          school_mode_enabled: boolean
          school_start_time: string
          school_year_end: string
          school_year_start: string
          timezone: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          audio_retention_days?: number
          created_at?: string
          data_retention_months?: number
          disable_session_replay_for_students?: boolean
          id?: string
          pseudonymize_ai_requests?: boolean
          rpg_v2_hooks_enabled?: boolean
          school_end_time?: string
          school_mode_enabled?: boolean
          school_start_time?: string
          school_year_end?: string
          school_year_start?: string
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          audio_retention_days?: number
          created_at?: string
          data_retention_months?: number
          disable_session_replay_for_students?: boolean
          id?: string
          pseudonymize_ai_requests?: boolean
          rpg_v2_hooks_enabled?: boolean
          school_end_time?: string
          school_mode_enabled?: boolean
          school_start_time?: string
          school_year_end?: string
          school_year_start?: string
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      schools: {
        Row: {
          created_at: string
          created_by: string | null
          district_id: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          district_id: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          district_id?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schools_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "schools_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "schools_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      security_audit_log: {
        Row: {
          action_type: string
          created_at: string
          id: string
          ip_address: unknown
          metadata: Json | null
          prev_hash: string | null
          record_id: string | null
          row_hash: string | null
          table_name: string
          user_agent: string | null
          user_email: string | null
          user_id: string | null
          user_role: Database["public"]["Enums"]["app_role"] | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          prev_hash?: string | null
          record_id?: string | null
          row_hash?: string | null
          table_name: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
          user_role?: Database["public"]["Enums"]["app_role"] | null
        }
        Update: {
          action_type?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          prev_hash?: string | null
          record_id?: string | null
          row_hash?: string | null
          table_name?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
          user_role?: Database["public"]["Enums"]["app_role"] | null
        }
        Relationships: []
      }
      sms_notification_logs: {
        Row: {
          created_at: string
          delivered_at: string | null
          drill_session_id: string | null
          error_message: string | null
          id: string
          message_content: string
          message_type: string
          phone_number: string
          recipient_id: string
          recipient_type: string
          sent_at: string | null
          status: string
          twilio_sid: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_at?: string | null
          drill_session_id?: string | null
          error_message?: string | null
          id?: string
          message_content: string
          message_type: string
          phone_number: string
          recipient_id: string
          recipient_type: string
          sent_at?: string | null
          status?: string
          twilio_sid?: string | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          drill_session_id?: string | null
          error_message?: string | null
          id?: string
          message_content?: string
          message_type?: string
          phone_number?: string
          recipient_id?: string
          recipient_type?: string
          sent_at?: string | null
          status?: string
          twilio_sid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sms_notification_logs_drill_session_id_fkey"
            columns: ["drill_session_id"]
            isOneToOne: false
            referencedRelation: "drill_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      story_votes: {
        Row: {
          created_at: string | null
          helped_learn: boolean | null
          id: string
          story_id: string
          student_id: string
          thumbs_up: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          helped_learn?: boolean | null
          id?: string
          story_id: string
          student_id: string
          thumbs_up?: boolean | null
        }
        Update: {
          created_at?: string | null
          helped_learn?: boolean | null
          id?: string
          story_id?: string
          student_id?: string
          thumbs_up?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "story_votes_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "reading_library"
            referencedColumns: ["id"]
          },
        ]
      }
      student_allergies: {
        Row: {
          allergy_name: string
          created_at: string
          description: string | null
          id: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allergy_name: string
          created_at?: string
          description?: string | null
          id?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          allergy_name?: string
          created_at?: string
          description?: string | null
          id?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_allergies_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_behavior_stats: {
        Row: {
          best_streak: number
          classroom_id: string
          created_at: string
          current_streak: number
          id: string
          last_positive_date: string | null
          student_id: string
          total_points: number
          updated_at: string
          week_start_date: string
          weekly_points: number
        }
        ComputedFields: never
        Insert: {
          best_streak?: number
          classroom_id: string
          created_at?: string
          current_streak?: number
          id?: string
          last_positive_date?: string | null
          student_id: string
          total_points?: number
          updated_at?: string
          week_start_date?: string
          weekly_points?: number
        }
        Update: {
          best_streak?: number
          classroom_id?: string
          created_at?: string
          current_streak?: number
          id?: string
          last_positive_date?: string | null
          student_id?: string
          total_points?: number
          updated_at?: string
          week_start_date?: string
          weekly_points?: number
        }
        Relationships: [
          {
            foreignKeyName: "student_behavior_stats_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_behavior_stats_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_benchmark_results: {
        Row: {
          accuracy_percentage: number | null
          assessment_date: string
          audio_url: string | null
          benchmark_status: string
          classroom_id: string
          created_at: string
          duration_seconds: number | null
          fluency_level: string | null
          grade_level: number
          id: string
          miscue_count: number | null
          notes: string | null
          passage_difficulty: string | null
          passage_title: string | null
          period_id: string | null
          prosody_score: number | null
          self_corrections: number | null
          student_id: string
          wcpm: number
          words_read: number | null
        }
        ComputedFields: never
        Insert: {
          accuracy_percentage?: number | null
          assessment_date?: string
          audio_url?: string | null
          benchmark_status: string
          classroom_id: string
          created_at?: string
          duration_seconds?: number | null
          fluency_level?: string | null
          grade_level: number
          id?: string
          miscue_count?: number | null
          notes?: string | null
          passage_difficulty?: string | null
          passage_title?: string | null
          period_id?: string | null
          prosody_score?: number | null
          self_corrections?: number | null
          student_id: string
          wcpm: number
          words_read?: number | null
        }
        Update: {
          accuracy_percentage?: number | null
          assessment_date?: string
          audio_url?: string | null
          benchmark_status?: string
          classroom_id?: string
          created_at?: string
          duration_seconds?: number | null
          fluency_level?: string | null
          grade_level?: number
          id?: string
          miscue_count?: number | null
          notes?: string | null
          passage_difficulty?: string | null
          passage_title?: string | null
          period_id?: string | null
          prosody_score?: number | null
          self_corrections?: number | null
          student_id?: string
          wcpm?: number
          words_read?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_benchmark_results_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_benchmark_results_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "benchmark_assessment_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_benchmark_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_credentials: {
        Row: {
          classroom_id: string | null
          created_at: string
          created_by: string | null
          failed_attempts: number
          id: string
          last_login_at: string | null
          locked_until: string | null
          must_reset: boolean
          pin_hash: string
          pin_salt: string
          updated_at: string
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          classroom_id?: string | null
          created_at?: string
          created_by?: string | null
          failed_attempts?: number
          id?: string
          last_login_at?: string | null
          locked_until?: string | null
          must_reset?: boolean
          pin_hash: string
          pin_salt: string
          updated_at?: string
          user_id: string
          username: string
        }
        Update: {
          classroom_id?: string | null
          created_at?: string
          created_by?: string | null
          failed_attempts?: number
          id?: string
          last_login_at?: string | null
          locked_until?: string | null
          must_reset?: boolean
          pin_hash?: string
          pin_salt?: string
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_credentials_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_credentials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_credentials_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_error_patterns: {
        Row: {
          created_at: string | null
          error_type: string
          frequency: number | null
          id: string
          last_seen: string | null
          mastered: boolean | null
          student_id: string
          word_examples: string[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_type: string
          frequency?: number | null
          id?: string
          last_seen?: string | null
          mastered?: boolean | null
          student_id: string
          word_examples: string[]
        }
        Update: {
          created_at?: string | null
          error_type?: string
          frequency?: number | null
          id?: string
          last_seen?: string | null
          mastered?: boolean | null
          student_id?: string
          word_examples?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "student_error_patterns_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_id_signin_attempts: {
        Row: {
          attempted_at: string
          id: string
          ip_hash: string
          student_id_attempt: string
          succeeded: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: string
          ip_hash: string
          student_id_attempt: string
          succeeded?: boolean
        }
        Update: {
          attempted_at?: string
          id?: string
          ip_hash?: string
          student_id_attempt?: string
          succeeded?: boolean
        }
        Relationships: []
      }
      student_interventions: {
        Row: {
          classroom_id: string
          created_at: string
          id: string
          intervention_type: string
          notes: string | null
          resolved_at: string | null
          risk_score_after: number | null
          risk_score_before: number
          status: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          id?: string
          intervention_type: string
          notes?: string | null
          resolved_at?: string | null
          risk_score_after?: number | null
          risk_score_before: number
          status?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          id?: string
          intervention_type?: string
          notes?: string | null
          resolved_at?: string | null
          risk_score_after?: number | null
          risk_score_before?: number
          status?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_interventions_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      student_medications: {
        Row: {
          created_at: string
          description: string | null
          dose: string
          id: string
          medication_name: string
          notes: string | null
          student_id: string
          time_of_day: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          dose: string
          id?: string
          medication_name: string
          notes?: string | null
          student_id: string
          time_of_day: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          dose?: string
          id?: string
          medication_name?: string
          notes?: string | null
          student_id?: string
          time_of_day?: string
          updated_at?: string
        }
        Relationships: []
      }
      student_pickups: {
        Row: {
          created_at: string | null
          id: string
          location: string | null
          notes: string | null
          picked_up_by: string | null
          pickup_time: string | null
          qr_verified: boolean | null
          relationship: string
          released_by_teacher_id: string | null
          reunification_event_id: string | null
          student_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          picked_up_by?: string | null
          pickup_time?: string | null
          qr_verified?: boolean | null
          relationship: string
          released_by_teacher_id?: string | null
          reunification_event_id?: string | null
          student_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          picked_up_by?: string | null
          pickup_time?: string | null
          qr_verified?: boolean | null
          relationship?: string
          released_by_teacher_id?: string | null
          reunification_event_id?: string | null
          student_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_pickups_picked_up_by_fkey"
            columns: ["picked_up_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_pickups_released_by_teacher_id_fkey"
            columns: ["released_by_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_pickups_reunification_event_id_fkey"
            columns: ["reunification_event_id"]
            isOneToOne: false
            referencedRelation: "reunification_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_pickups_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_profiles: {
        Row: {
          created_at: string
          id: string
          stats: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          stats?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          stats?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_q_tables: {
        Row: {
          created_at: string
          id: string
          last_action: string | null
          last_reward: number | null
          q_table: NonNullable<Json>
          student_id: string
          total_updates: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_action?: string | null
          last_reward?: number | null
          q_table?: NonNullable<Json>
          student_id: string
          total_updates?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_action?: string | null
          last_reward?: number | null
          q_table?: NonNullable<Json>
          student_id?: string
          total_updates?: number
          updated_at?: string
        }
        Relationships: []
      }
      student_reading_progress: {
        Row: {
          best_accuracy: number | null
          best_wpm: number | null
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          grade_mode: string
          id: string
          story_id: string
          student_id: string
          times_read: number | null
        }
        ComputedFields: never
        Insert: {
          best_accuracy?: number | null
          best_wpm?: number | null
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          grade_mode?: string
          id?: string
          story_id: string
          student_id: string
          times_read?: number | null
        }
        Update: {
          best_accuracy?: number | null
          best_wpm?: number | null
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          grade_mode?: string
          id?: string
          story_id?: string
          student_id?: string
          times_read?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_reading_progress_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "reading_library"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_reading_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_reading_stats: {
        Row: {
          badges_earned: string[] | null
          created_at: string | null
          current_streak_days: number | null
          grade_mode: string
          id: string
          last_activity_date: string | null
          level: number | null
          longest_streak_days: number | null
          student_id: string
          total_sessions: number | null
          total_words_read: number | null
          updated_at: string | null
          xp_points: number | null
        }
        ComputedFields: never
        Insert: {
          badges_earned?: string[] | null
          created_at?: string | null
          current_streak_days?: number | null
          grade_mode?: string
          id?: string
          last_activity_date?: string | null
          level?: number | null
          longest_streak_days?: number | null
          student_id: string
          total_sessions?: number | null
          total_words_read?: number | null
          updated_at?: string | null
          xp_points?: number | null
        }
        Update: {
          badges_earned?: string[] | null
          created_at?: string | null
          current_streak_days?: number | null
          grade_mode?: string
          id?: string
          last_activity_date?: string | null
          level?: number | null
          longest_streak_days?: number | null
          student_id?: string
          total_sessions?: number | null
          total_words_read?: number | null
          updated_at?: string | null
          xp_points?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_reading_stats_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_risk_history: {
        Row: {
          classroom_id: string
          created_at: string
          factors: NonNullable<Json>
          id: string
          risk_level: string
          risk_score: number
          student_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          risk_level: string
          risk_score: number
          student_id: string
        }
        Update: {
          classroom_id?: string
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          risk_level?: string
          risk_score?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_risk_history_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      student_signup_consents: {
        Row: {
          consent_date: string | null
          consent_given: boolean
          consent_token: string
          created_at: string
          district_id: string | null
          expires_at: string
          full_name: string | null
          id: string
          ip_address: string | null
          parent_email: string
          parent_name: string
          student_email: string
          student_role: string | null
        }
        ComputedFields: never
        Insert: {
          consent_date?: string | null
          consent_given?: boolean
          consent_token: string
          created_at?: string
          district_id?: string | null
          expires_at?: string
          full_name?: string | null
          id?: string
          ip_address?: string | null
          parent_email: string
          parent_name: string
          student_email: string
          student_role?: string | null
        }
        Update: {
          consent_date?: string | null
          consent_given?: boolean
          consent_token?: string
          created_at?: string
          district_id?: string | null
          expires_at?: string
          full_name?: string | null
          id?: string
          ip_address?: string | null
          parent_email?: string
          parent_name?: string
          student_email?: string
          student_role?: string | null
        }
        Relationships: []
      }
      student_skill_vectors: {
        Row: {
          annotation_sophistication_trend: number | null
          cross_modal_risk_score: number | null
          current_difficulty_level: number | null
          difficulty_history: Json | null
          fluency_metrics: Json | null
          highlight_strategy_profile: Json | null
          last_difficulty_update: string | null
          last_updated: string
          performance_trend: number | null
          phoneme_scores: Json | null
          predicted_comprehension_score: number | null
          prosody_metrics: Json | null
          reading_metrics: Json | null
          student_id: string
          transfer_learning_insights: Json | null
          vector: NonNullable<Json>
          weekly_improvement: number | null
        }
        ComputedFields: never
        Insert: {
          annotation_sophistication_trend?: number | null
          cross_modal_risk_score?: number | null
          current_difficulty_level?: number | null
          difficulty_history?: Json | null
          fluency_metrics?: Json | null
          highlight_strategy_profile?: Json | null
          last_difficulty_update?: string | null
          last_updated?: string
          performance_trend?: number | null
          phoneme_scores?: Json | null
          predicted_comprehension_score?: number | null
          prosody_metrics?: Json | null
          reading_metrics?: Json | null
          student_id: string
          transfer_learning_insights?: Json | null
          vector?: NonNullable<Json>
          weekly_improvement?: number | null
        }
        Update: {
          annotation_sophistication_trend?: number | null
          cross_modal_risk_score?: number | null
          current_difficulty_level?: number | null
          difficulty_history?: Json | null
          fluency_metrics?: Json | null
          highlight_strategy_profile?: Json | null
          last_difficulty_update?: string | null
          last_updated?: string
          performance_trend?: number | null
          phoneme_scores?: Json | null
          predicted_comprehension_score?: number | null
          prosody_metrics?: Json | null
          reading_metrics?: Json | null
          student_id?: string
          transfer_learning_insights?: Json | null
          vector?: NonNullable<Json>
          weekly_improvement?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_skill_vectors_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_standard_scores: {
        Row: {
          assignments_completed: number
          classroom_id: string
          created_at: string
          id: string
          last_updated: string
          mastery_percentage: number
          standard_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          assignments_completed?: number
          classroom_id: string
          created_at?: string
          id?: string
          last_updated?: string
          mastery_percentage?: number
          standard_id: string
          student_id: string
        }
        Update: {
          assignments_completed?: number
          classroom_id?: string
          created_at?: string
          id?: string
          last_updated?: string
          mastery_percentage?: number
          standard_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_standard_scores_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_standard_scores_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "learning_standards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_standard_scores_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_vocabulary: {
        Row: {
          collected_at: string | null
          definition: string | null
          id: string
          mastered: boolean | null
          source_story_id: string | null
          student_id: string
          times_correct: number | null
          times_seen: number | null
          updated_at: string | null
          word: string
        }
        ComputedFields: never
        Insert: {
          collected_at?: string | null
          definition?: string | null
          id?: string
          mastered?: boolean | null
          source_story_id?: string | null
          student_id: string
          times_correct?: number | null
          times_seen?: number | null
          updated_at?: string | null
          word: string
        }
        Update: {
          collected_at?: string | null
          definition?: string | null
          id?: string
          mastered?: boolean | null
          source_story_id?: string | null
          student_id?: string
          times_correct?: number | null
          times_seen?: number | null
          updated_at?: string | null
          word?: string
        }
        Relationships: []
      }
      substitute_access_links: {
        Row: {
          access_code: string
          access_end: string
          access_start: string
          classroom_id: string
          created_at: string
          id: string
          is_active: boolean | null
          permissions: Json | null
          substitute_email: string | null
          substitute_name: string | null
          teacher_id: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          access_code: string
          access_end: string
          access_start: string
          classroom_id: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          permissions?: Json | null
          substitute_email?: string | null
          substitute_name?: string | null
          teacher_id: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          access_code?: string
          access_end?: string
          access_start?: string
          classroom_id?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          permissions?: Json | null
          substitute_email?: string | null
          substitute_name?: string | null
          teacher_id?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "substitute_access_links_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "substitute_access_links_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "substitute_access_links_used_by_fkey"
            columns: ["used_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      super_admin_grants: {
        Row: {
          created_at: string
          granted_by: string | null
          previous_role: Database["public"]["Enums"]["app_role"] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          previous_role?: Database["public"]["Enums"]["app_role"] | null
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          previous_role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      teacher_action_log: {
        Row: {
          action_data: NonNullable<Json>
          action_type: string
          created_at: string
          id: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          action_data: NonNullable<Json>
          action_type: string
          created_at?: string
          id?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          action_data?: NonNullable<Json>
          action_type?: string
          created_at?: string
          id?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_action_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_action_log_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_game_scores: {
        Row: {
          game_type: string
          id: string
          played_at: string
          score: number
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          game_type: string
          id?: string
          played_at?: string
          score?: number
          teacher_id: string
        }
        Update: {
          game_type?: string
          id?: string
          played_at?: string
          score?: number
          teacher_id?: string
        }
        Relationships: []
      }
      teacher_journal_entries: {
        Row: {
          checklist_items: Json | null
          classroom_id: string | null
          created_at: string
          energy_level: number | null
          entry_date: string
          gratitude: string | null
          id: string
          mood: string
          note: string | null
          teacher_id: string
          updated_at: string
          win_of_the_day: string | null
        }
        ComputedFields: never
        Insert: {
          checklist_items?: Json | null
          classroom_id?: string | null
          created_at?: string
          energy_level?: number | null
          entry_date?: string
          gratitude?: string | null
          id?: string
          mood: string
          note?: string | null
          teacher_id: string
          updated_at?: string
          win_of_the_day?: string | null
        }
        Update: {
          checklist_items?: Json | null
          classroom_id?: string | null
          created_at?: string
          energy_level?: number | null
          entry_date?: string
          gratitude?: string | null
          id?: string
          mood?: string
          note?: string | null
          teacher_id?: string
          updated_at?: string
          win_of_the_day?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "teacher_journal_entries_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_office_hours: {
        Row: {
          created_at: string
          days_of_week: string[]
          end_date: string | null
          end_time: string
          id: string
          is_recurring: boolean
          location: string | null
          meeting_duration_minutes: number
          meeting_type: string
          notes: string | null
          specific_date: string | null
          start_date: string | null
          start_time: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days_of_week: string[]
          end_date?: string | null
          end_time: string
          id?: string
          is_recurring?: boolean
          location?: string | null
          meeting_duration_minutes?: number
          meeting_type?: string
          notes?: string | null
          specific_date?: string | null
          start_date?: string | null
          start_time: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          days_of_week?: string[]
          end_date?: string | null
          end_time?: string
          id?: string
          is_recurring?: boolean
          location?: string | null
          meeting_duration_minutes?: number
          meeting_type?: string
          notes?: string | null
          specific_date?: string | null
          start_date?: string | null
          start_time?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_office_hours_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_resources: {
        Row: {
          created_at: string
          id: string
          name: string
          teacher_id: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          teacher_id: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          teacher_id?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      teacher_student_notes: {
        Row: {
          audio_url: string | null
          classroom_id: string
          content: string
          created_at: string
          id: string
          note_type: string
          read_by_student: boolean | null
          student_id: string
          teacher_id: string
          visible_to_student: boolean | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          classroom_id: string
          content: string
          created_at?: string
          id?: string
          note_type: string
          read_by_student?: boolean | null
          student_id: string
          teacher_id: string
          visible_to_student?: boolean | null
        }
        Update: {
          audio_url?: string | null
          classroom_id?: string
          content?: string
          created_at?: string
          id?: string
          note_type?: string
          read_by_student?: boolean | null
          student_id?: string
          teacher_id?: string
          visible_to_student?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "teacher_student_notes_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_student_notes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_student_notes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_summaries: {
        Row: {
          assignments_analyzed: number
          aura_records_analyzed: number
          classroom_id: string
          generated_at: string
          id: string
          students_count: number
          summary_data: NonNullable<Json>
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          assignments_analyzed: number
          aura_records_analyzed: number
          classroom_id: string
          generated_at?: string
          id?: string
          students_count: number
          summary_data: NonNullable<Json>
          teacher_id: string
        }
        Update: {
          assignments_analyzed?: number
          aura_records_analyzed?: number
          classroom_id?: string
          generated_at?: string
          id?: string
          students_count?: number
          summary_data?: NonNullable<Json>
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_summaries_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_summaries_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      text_highlights: {
        Row: {
          annotation: string | null
          color: string
          created_at: string
          end_offset: number
          highlighted_text: string
          id: string
          start_offset: number
          student_id: string
          submission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annotation?: string | null
          color?: string
          created_at?: string
          end_offset: number
          highlighted_text: string
          id?: string
          start_offset: number
          student_id: string
          submission_id: string
          updated_at?: string
        }
        Update: {
          annotation?: string | null
          color?: string
          created_at?: string
          end_offset?: number
          highlighted_text?: string
          id?: string
          start_offset?: number
          student_id?: string
          submission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "text_highlights_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "text_highlights_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "assignment_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_players: {
        Row: {
          created_at: string
          eliminated_at: string | null
          id: string
          profile_id: string
          seed: number
          status: Database["public"]["Enums"]["elimination_status"]
          tournament_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eliminated_at?: string | null
          id?: string
          profile_id: string
          seed: number
          status?: Database["public"]["Enums"]["elimination_status"]
          tournament_id: string
        }
        Update: {
          created_at?: string
          eliminated_at?: string | null
          id?: string
          profile_id?: string
          seed?: number
          status?: Database["public"]["Enums"]["elimination_status"]
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_players_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_questions: {
        Row: {
          created_at: string | null
          id: string
          question_id: string
          sequence: number
          tournament_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          question_id: string
          sequence: number
          tournament_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          question_id?: string
          sequence?: number
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_questions_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournaments: {
        Row: {
          classroom_id: string
          completed_at: string | null
          created_at: string
          created_by: string
          game_type: string
          id: string
          name: string
          started_at: string | null
          status: Database["public"]["Enums"]["tournament_status"]
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          completed_at?: string | null
          created_at?: string
          created_by: string
          game_type?: string
          id?: string
          name: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["tournament_status"]
        }
        Update: {
          classroom_id?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string
          game_type?: string
          id?: string
          name?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["tournament_status"]
        }
        Relationships: [
          {
            foreignKeyName: "tournaments_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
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
      village_items: {
        Row: {
          created_at: string
          gold_cost: number
          id: string
          image_url: string | null
          name: string
          rarity: string
          slug: string
          sort_order: number
          token_cost: number
          unlock_requirement: NonNullable<Json>
          updated_at: string
          zone_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gold_cost?: number
          id?: string
          image_url?: string | null
          name: string
          rarity?: string
          slug: string
          sort_order?: number
          token_cost?: number
          unlock_requirement?: NonNullable<Json>
          updated_at?: string
          zone_id?: string | null
        }
        Update: {
          created_at?: string
          gold_cost?: number
          id?: string
          image_url?: string | null
          name?: string
          rarity?: string
          slug?: string
          sort_order?: number
          token_cost?: number
          unlock_requirement?: NonNullable<Json>
          updated_at?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "village_items_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "village_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      village_unlock_log: {
        Row: {
          id: string
          item_id: string | null
          reason: string
          unlocked_at: string
          user_id: string
          zone_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          item_id?: string | null
          reason: string
          unlocked_at?: string
          user_id: string
          zone_id?: string | null
        }
        Update: {
          id?: string
          item_id?: string | null
          reason?: string
          unlocked_at?: string
          user_id?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "village_unlock_log_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "village_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "village_unlock_log_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "village_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      village_zones: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          sort_order: number
          unlock_requirement: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
          unlock_requirement?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          unlock_requirement?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      visitors: {
        Row: {
          badge_number: string | null
          checked_in_at: string
          checked_out_at: string | null
          company_organization: string | null
          created_at: string
          email: string | null
          expected_checkout: string | null
          first_name: string
          host_id: string | null
          host_name: string | null
          id: string
          is_on_campus: boolean | null
          last_name: string
          phone_number: string | null
          photo_url: string | null
          purpose: string
          school_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge_number?: string | null
          checked_in_at?: string
          checked_out_at?: string | null
          company_organization?: string | null
          created_at?: string
          email?: string | null
          expected_checkout?: string | null
          first_name: string
          host_id?: string | null
          host_name?: string | null
          id?: string
          is_on_campus?: boolean | null
          last_name: string
          phone_number?: string | null
          photo_url?: string | null
          purpose: string
          school_id?: string | null
          updated_at?: string
        }
        Update: {
          badge_number?: string | null
          checked_in_at?: string
          checked_out_at?: string | null
          company_organization?: string | null
          created_at?: string
          email?: string | null
          expected_checkout?: string | null
          first_name?: string
          host_id?: string | null
          host_name?: string | null
          id?: string
          is_on_campus?: boolean | null
          last_name?: string
          phone_number?: string | null
          photo_url?: string | null
          purpose?: string
          school_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitors_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitors_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "visitors_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_public"
            referencedColumns: ["district_code"]
          },
          {
            foreignKeyName: "visitors_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "districts_safe"
            referencedColumns: ["district_code"]
          },
        ]
      }
      weekly_challenges: {
        Row: {
          challenge_type: string
          completed_at: string | null
          created_at: string
          current_value: number
          description: string | null
          id: string
          reward_gold: number
          reward_xp: number
          student_id: string
          target_value: number
          title: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          challenge_type: string
          completed_at?: string | null
          created_at?: string
          current_value?: number
          description?: string | null
          id?: string
          reward_gold?: number
          reward_xp?: number
          student_id: string
          target_value: number
          title: string
          week_start: string
        }
        Update: {
          challenge_type?: string
          completed_at?: string | null
          created_at?: string
          current_value?: number
          description?: string | null
          id?: string
          reward_gold?: number
          reward_xp?: number
          student_id?: string
          target_value?: number
          title?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "weekly_challenges_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      word_readings: {
        Row: {
          created_at: string | null
          end_time_ms: number
          hesitation_detected: boolean | null
          id: string
          mispronunciation_type: string | null
          phonemes_detected: Json | null
          phonemes_expected: Json | null
          session_id: string
          start_time_ms: number
          was_correct: boolean
          word_index: number
          word_text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          end_time_ms: number
          hesitation_detected?: boolean | null
          id?: string
          mispronunciation_type?: string | null
          phonemes_detected?: Json | null
          phonemes_expected?: Json | null
          session_id: string
          start_time_ms: number
          was_correct: boolean
          word_index: number
          word_text: string
        }
        Update: {
          created_at?: string | null
          end_time_ms?: number
          hesitation_detected?: boolean | null
          id?: string
          mispronunciation_type?: string | null
          phonemes_detected?: Json | null
          phonemes_expected?: Json | null
          session_id?: string
          start_time_ms?: number
          was_correct?: boolean
          word_index?: number
          word_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "word_readings_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "reading_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      world_backgrounds: {
        Row: {
          created_at: string | null
          generated_at: string | null
          id: string
          image_url: string | null
          prompt: string
          updated_at: string | null
          world_id: number
          world_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          generated_at?: string | null
          id?: string
          image_url?: string | null
          prompt: string
          updated_at?: string | null
          world_id: number
          world_name: string
        }
        Update: {
          created_at?: string | null
          generated_at?: string | null
          id?: string
          image_url?: string | null
          prompt?: string
          updated_at?: string | null
          world_id?: number
          world_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      districts_public: {
        Row: {
          district_code: string | null
          is_visible: boolean | null
          name: string | null
          slug: string | null
        }
        ComputedFields: never
        Insert: {
          district_code?: string | null
          is_visible?: boolean | null
          name?: string | null
          slug?: string | null
        }
        Update: {
          district_code?: string | null
          is_visible?: boolean | null
          name?: string | null
          slug?: string | null
        }
        Relationships: []
      }
      districts_safe: {
        Row: {
          created_at: string | null
          district_code: string | null
          email_domains: string[] | null
          is_visible: boolean | null
          logo_url: string | null
          name: string | null
          slug: string | null
          subscription_tier: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          district_code?: string | null
          email_domains?: string[] | null
          is_visible?: boolean | null
          logo_url?: string | null
          name?: string | null
          slug?: string | null
          subscription_tier?: string | null
        }
        Update: {
          created_at?: string | null
          district_code?: string | null
          email_domains?: string[] | null
          is_visible?: boolean | null
          logo_url?: string | null
          name?: string | null
          slug?: string | null
          subscription_tier?: string | null
        }
        Relationships: []
      }
      security_summary: {
        Row: {
          category: string | null
          last_activity: string | null
          total_records: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_can_access_school: {
        Args: { _admin_id: string; _school_district_id: string }
        Returns: boolean
      }
      admin_can_update_profile_in_district: {
        Args: { _admin_id: string; _profile_district_id: string }
        Returns: boolean
      }
      admin_can_view_classroom: {
        Args: { _admin_id: string; _teacher_id: string }
        Returns: boolean
      }
      approve_club_join_request: {
        Args: { p_request_id: string }
        Returns: Json
      }
      approve_student_join_request: {
        Args: { p_request_id: string }
        Returns: Json
      }
      attempt_buzz: {
        Args: {
          p_match_id: string
          p_seq: number
          p_tournament_player_id: string
        }
        Returns: Json
      }
      award_village_progress: {
        Args: { _tokens?: number; _user_id: string }
        Returns: {
          created_at: string
          last_village_visit_at: string | null
          owned_item_ids: string[]
          placed_items: NonNullable<Json>
          tokens: number
          unlocked_zone_ids: string[]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "player_village_state"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      can_parent_view_classroom: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      can_parent_view_student_profile: {
        Args: { _student_id: string; _user_id: string }
        Returns: boolean
      }
      can_read_tournament_questions: {
        Args: { _tournament_id: string; _user_id: string }
        Returns: boolean
      }
      can_view_teacher_office_hours: {
        Args: { _teacher_id: string }
        Returns: boolean
      }
      check_consent_exists: {
        Args: { p_student_email: string }
        Returns: {
          consent_given: boolean
          id: string
        }[]
      }
      check_email_exists_secure: { Args: { p_email: string }; Returns: boolean }
      check_student_id_signin_rate: {
        Args: { p_ip_hash: string; p_student_id_attempt: string }
        Returns: Json
      }
      check_village_unlocks: {
        Args: { _user_id: string }
        Returns: {
          reason: string
          zone_id: string
          zone_slug: string
        }[]
      }
      claim_ai_evaluation_jobs: {
        Args: { _limit?: number }
        Returns: {
          attempts: number
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          idempotency_key: string
          job_type: string
          locked_at: string | null
          max_attempts: number
          next_attempt_at: string
          payload: NonNullable<Json>
          result: Json | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "ai_evaluation_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_initial_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: boolean
      }
      cleanup_expired_safety_alerts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_signin_attempts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      compute_audit_row_hash: {
        Args: { _payload: Json; _prev_hash: string }
        Returns: string
      }
      compute_levenshtein: { Args: { a: string; b: string }; Returns: number }
      create_multiplayer_room: {
        Args: {
          p_enemy_type?: string
          p_grade_mode: string
          p_host_name?: string
          p_mode: string
          p_room_code: string
          p_story_passage: string
          p_story_title: string
          p_world_number: number
        }
        Returns: {
          enemy_type: string
          game_state: Json
          guest_id: string
          guest_name: string
          host_id: string
          host_name: string
          id: string
          mode: string
          room_code: string
          status: string
          story_passage: string
          story_title: string
          world_number: number
        }[]
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      deny_club_join_request: { Args: { p_request_id: string }; Returns: Json }
      deny_student_join_request: {
        Args: { p_request_id: string }
        Returns: Json
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      find_student_by_email_secure: {
        Args: { p_email: string }
        Returns: string
      }
      generate_district_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_join_code: { Args: Record<PropertyKey, never>; Returns: string }
      generate_unique_district_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_all_admins: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          district_id: string
          email: string
          full_name: string
          id: string
          school_id: string
          school_name: string
        }[]
      }
      get_all_students: {
        Args: Record<PropertyKey, never>
        Returns: {
          classroom_count: number
          district_id: string
          email: string
          full_name: string
          id: string
          parent_count: number
          school_id: string
          school_name: string
          student_id: string
        }[]
      }
      get_all_teachers: {
        Args: Record<PropertyKey, never>
        Returns: {
          classroom_count: number
          district_id: string
          email: string
          full_name: string
          id: string
          school_id: string
          school_name: string
        }[]
      }
      get_assignments_for_substitute: {
        Args: { p_classroom_id: string; p_link_id: string }
        Returns: {
          assignment_type: string
          category: string
          created_at: string
          description: string
          due_date: string
          id: string
          is_posted: boolean
          question_count: number
          status: string
          timer_minutes: number
          title: string
        }[]
      }
      get_castle_endless_leaderboard: {
        Args: { p_grade_mode: string; p_limit?: number; p_scope?: string }
        Returns: {
          achieved_at: string
          best_accuracy: number
          best_wave: number
          best_words: number
          display_name: string
          user_id: string
        }[]
      }
      get_classroom_detail: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: {
          created_at: string
          id: string
          join_code: string
          name: string
          teacher_email: string
          teacher_id: string
          teacher_name: string
        }[]
      }
      get_classroom_for_substitute: {
        Args: { p_classroom_id: string; p_link_id: string }
        Returns: {
          access_end: string
          created_at: string
          end_time: string
          grade: number
          id: string
          join_code: string
          location: string
          meeting_days: string[]
          name: string
          permissions: Json
          schedule_end_date: string
          schedule_start_date: string
          start_time: string
          subject: string
          substitute_name: string
          teacher_id: string
        }[]
      }
      get_classroom_leaderboard: {
        Args: { _classroom_id: string }
        Returns: Database["public"]["CompositeTypes"]["classroom_leaderboard_entry"][]
        SetofOptions: {
          from: "*"
          to: "classroom_leaderboard_entry"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_classroom_student_display_info: {
        Args: { _classroom_id: string; _requesting_user_id: string }
        Returns: {
          avatar_url: string
          display_name: string
          grade: number
          joined_at: string
          student_id: string
        }[]
      }
      get_classroom_students: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          grade: number
          joined_at: string
          student_id: string
        }[]
      }
      get_classroom_students_admin: {
        Args: { p_classroom_id: string }
        Returns: {
          email: string
          full_name: string
          joined_at: string
          student_id: string
        }[]
      }
      get_club_pending_requests: {
        Args: { _club_id: string }
        Returns: {
          club_id: string
          id: string
          requested_at: string
          status: string
          student_email: string
          student_id: string
          student_name: string
        }[]
      }
      get_club_profile_names: {
        Args: { club_id: string }
        Returns: {
          full_name: string
          profile_id: string
        }[]
      }
      get_consent_by_token: {
        Args: { p_token: string }
        Returns: {
          consent_given: boolean
          district_id: string
          expires_at: string
          full_name: string
          id: string
          parent_name: string
          student_email: string
          student_role: string
        }[]
      }
      get_directory_admins: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          id: string
        }[]
      }
      get_directory_teachers: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          id: string
        }[]
      }
      get_missing_students_with_escalation: {
        Args: { p_drill_session_id: string }
        Returns: {
          attendance_id: string
          classroom_id: string
          classroom_name: string
          escalation_level: number
          escalation_started_at: string
          parent_phone: string
          status: string
          student_id: string
          student_name: string
          teacher_id: string
          teacher_name: string
          time_missing_seconds: number
        }[]
      }
      get_parent_account: {
        Args: { _user_id: string }
        Returns: {
          created_at: string
          email: string
          full_name: string
          id: string
          user_id: string
        }[]
      }
      get_parent_child_info: {
        Args: { _parent_user_id: string; _student_id: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          grade: number
          student_id: string
        }[]
      }
      get_parent_children: {
        Args: { _user_id: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          grade: number
          student_id: string
        }[]
      }
      get_parent_id: { Args: { _user_id: string }; Returns: string }
      get_parent_student_links: {
        Args: { _user_id: string }
        Returns: {
          approved: boolean
          link_id: string
          requested_at: string
          student_email: string
          student_grade: number
          student_id: string
          student_name: string
        }[]
      }
      get_pending_join_requests: {
        Args: { _classroom_id: string }
        Returns: {
          classroom_id: string
          id: string
          requested_at: string
          status: string
          student_email: string
          student_id: string
          student_name: string
        }[]
      }
      get_signed_audio_url: {
        Args: {
          p_audio_path: string
          p_expires_in?: number
          p_student_id: string
        }
        Returns: string
      }
      get_student_assignment_stats: {
        Args: { _student_id: string }
        Returns: {
          completed_assignments: number
          total_assignments: number
        }[]
      }
      get_student_classroom_context: {
        Args: { _student_id: string }
        Returns: {
          classroom_id: string
          created_at: string
          grade: string
          id: string
          join_code: string
          joined_at: string
          name: string
          subject: string
          teacher_full_name: string
          teacher_id: string
        }[]
      }
      get_student_classrooms: {
        Args: { _user_id: string }
        Returns: {
          created_at: string
          id: string
          join_code: string
          name: string
          student_count: number
          teacher_name: string
        }[]
      }
      get_student_classrooms_admin: {
        Args: { p_student_id: string }
        Returns: {
          classroom_id: string
          classroom_name: string
          join_code: string
          joined_at: string
          teacher_name: string
        }[]
      }
      get_student_group_ids: {
        Args: { _student_id: string }
        Returns: {
          group_id: string
        }[]
      }
      get_student_parents_admin: {
        Args: { p_student_id: string }
        Returns: {
          approved: boolean
          approved_at: string
          parent_email: string
          parent_id: string
          parent_name: string
        }[]
      }
      get_students_for_substitute: {
        Args: { p_classroom_id: string; p_link_id: string }
        Returns: {
          email: string
          full_name: string
          joined_at: string
          student_id: string
        }[]
      }
      get_teacher_classrooms: {
        Args: { p_teacher_id: string }
        Returns: {
          created_at: string
          id: string
          join_code: string
          name: string
          student_count: number
        }[]
      }
      get_teacher_clubs: {
        Args: { p_teacher_id: string }
        Returns: {
          created_at: string
          description: string
          end_time: string
          id: string
          location: string
          meeting_days: string[]
          member_count: number
          name: string
          pending_request_count: number
          schedule_end_date: string
          schedule_start_date: string
          start_time: string
        }[]
      }
      get_tournament_players: {
        Args: { _tournament_id: string }
        Returns: {
          avatar_url: string
          created_at: string
          display_name: string
          eliminated_at: string
          id: string
          profile_id: string
          seed: number
          status: string
        }[]
      }
      get_user_district_id: { Args: { _user_id: string }; Returns: string }
      get_user_profile: {
        Args: { _user_id: string }
        Returns: {
          email: string
          full_name: string
          id: string
          role: string
          student_id: string
        }[]
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_aura_consent: {
        Args: { _student_id: string; _teacher_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_substitute_access: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      has_verified_mfa: { Args: { _user_id: string }; Returns: boolean }
      is_classmate: {
        Args: { _viewed_id: string; _viewer_id: string }
        Returns: boolean
      }
      is_classroom_student: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      is_classroom_teacher: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      is_coppa_blocked: { Args: { _user_id: string }; Returns: boolean }
      is_district_manager: { Args: { _user_id: string }; Returns: boolean }
      is_parent: { Args: { _user_id: string }; Returns: boolean }
      is_parent_of_student:
        | { Args: { _student_id: string }; Returns: boolean }
        | { Args: { _student_id: string; _user_id: string }; Returns: boolean }
      is_submission_teacher: {
        Args: { _submission_id: string; _user_id: string }
        Returns: boolean
      }
      is_teacher_of_classroom: {
        Args: { _classroom_id: string }
        Returns: boolean
      }
      is_teacher_of_student:
        | { Args: { _student_id: string }; Returns: boolean }
        | {
            Args: { _student_id: string; _teacher_id: string }
            Returns: boolean
          }
      is_teacher_of_student_classroom: {
        Args: { _student_id: string; _teacher_id: string }
        Returns: boolean
      }
      is_tournament_classroom_member: {
        Args: { _tournament_id: string; _user_id: string }
        Returns: boolean
      }
      is_tournament_player: {
        Args: { _tournament_id: string; _user_id: string }
        Returns: boolean
      }
      is_tournament_teacher: {
        Args: { _tournament_id: string; _user_id: string }
        Returns: boolean
      }
      join_classroom_by_code: { Args: { p_join_code: string }; Returns: Json }
      join_multiplayer_room: {
        Args: { p_room_code: string }
        Returns: {
          enemy_type: string
          game_state: Json
          guest_id: string
          guest_name: string
          host_id: string
          host_name: string
          id: string
          mode: string
          room_code: string
          status: string
          story_passage: string
          story_title: string
          world_number: number
        }[]
      }
      log_aura_access: {
        Args: {
          p_access_context?: string
          p_access_type: string
          p_record_id: string
          p_student_id: string
        }
        Returns: undefined
      }
      mask_email: {
        Args: { email: string; viewer_id: string }
        Returns: string
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      parent_can_see_student: {
        Args: { _parent_id: string; _student_id: string }
        Returns: boolean
      }
      parent_has_aura_consent: {
        Args: { _student_id: string }
        Returns: boolean
      }
      peek_classroom_join_code: { Args: { p_join_code: string }; Returns: Json }
      prek_merge_level_json: {
        Args: { _column: string; _level_id: string; _patch: Json }
        Returns: undefined
      }
      purchase_castle_hero_level: {
        Args: { p_cost: number; p_grade_mode: string; p_hero_id: string }
        Returns: Json
      }
      purchase_castle_hero_unlock: {
        Args: { p_cost: number; p_grade_mode: string; p_hero_id: string }
        Returns: Json
      }
      purchase_castle_upgrade: {
        Args: { p_cost: number; p_grade_mode: string; p_track: string }
        Returns: Json
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      record_student_id_signin_success: {
        Args: { p_ip_hash: string; p_student_id_attempt: string }
        Returns: undefined
      }
      redeem_classroom_join_code: {
        Args: { p_join_code: string; p_student_id: string }
        Returns: Json
      }
      roll_boss_loot: {
        Args: { _boss_id: string; _world_number: number }
        Returns: {
          item_id: string
          loot_id: string
          rarity: string
          slot: string
          stats: Json
        }[]
      }
      rpg_award_quest_progress: {
        Args: { p_delta: number; p_quest_type: string; p_season_id: string }
        Returns: {
          quest_completed: boolean
          season_xp: number
          xp_awarded: number
        }[]
      }
      rpg_award_rank_points: {
        Args: { _delta: number; _season_id: string; _win: boolean }
        Returns: {
          losses: number
          rank_points: number
          tier: string
          wins: number
        }[]
      }
      rpg_claim_season_tier: {
        Args: { p_required_xp: number; p_season_id: string; p_tier: number }
        Returns: {
          claimed_tiers: number[]
          success: boolean
        }[]
      }
      rpg_ensure_daily_quests: {
        Args: Record<PropertyKey, never>
        Returns: {
          completed_at: string | null
          created_at: string
          current_count: number
          id: string
          quest_date: string
          quest_type: string
          target_count: number
          user_id: string
          xp_reward: number
        }[]
        SetofOptions: {
          from: "*"
          to: "rpg_daily_quests"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      rpg_generate_highlight: {
        Args: {
          _damage_dealt: number
          _enemy_id: string
          _enemy_name: string
          _perfect_blocks: number
          _stats: Json
          _turns_taken: number
          _world_number: number
        }
        Returns: {
          id: string
          shareable_slug: string
        }[]
      }
      rpg_get_highlight_by_slug: {
        Args: { _slug: string }
        Returns: {
          created_at: string
          damage_dealt: number
          enemy_name: string
          perfect_blocks: number
          stats: Json
          turns_taken: number
          world_number: number
        }[]
      }
      rpg_set_active_cosmetic: {
        Args: {
          _kind: string
          _label: string
          _reward_id: string
          _season_id: string
        }
        Returns: undefined
      }
      seed_default_behavior_categories: {
        Args: { p_classroom_id: string }
        Returns: undefined
      }
      submit_answer_tx:
        | {
            Args: {
              p_answer_text: string
              p_match_event_id: string
              p_match_id: string
              p_tournament_player_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_answer_text: string
              p_match_id: string
              p_seq: number
              p_tournament_player_id: string
            }
            Returns: Json
          }
      submit_pvp_action: {
        Args: {
          p_action: string
          p_expected_rev: number
          p_payload?: Json
          p_room_id: string
        }
        Returns: {
          applied: boolean
          game_state: Json
          reason: string
          status: string
          updated_at: string
        }[]
      }
      sync_multiplayer_room_state: {
        Args: { p_game_state: Json; p_room_id: string; p_status?: string }
        Returns: {
          game_state: Json
          status: string
          updated_at: string
        }[]
      }
      update_user_district:
        | {
            Args: { p_district_id: string; p_user_id: string }
            Returns: undefined
          }
        | {
            Args: { p_district_id: string; p_user_id: string }
            Returns: undefined
          }
      upsert_reading_stats:
        | {
            Args: {
              p_student_id: string
              p_words_read: number
              p_xp_earned: number
            }
            Returns: undefined
          }
        | {
            Args: {
              p_grade_mode?: string
              p_student_id: string
              p_words_read: number
              p_xp_earned: number
            }
            Returns: undefined
          }
      user_belongs_to_school: {
        Args: { _school_id: string; _user_id: string }
        Returns: boolean
      }
      user_in_classroom: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      user_owns_classroom: {
        Args: { _classroom_id: string; _user_id: string }
        Returns: boolean
      }
      validate_substitute_access: {
        Args: { p_access_code: string; p_email: string }
        Returns: Json
      }
      verify_audit_chain: {
        Args: { _table: string }
        Returns: {
          broken_at: string
          broken_id: string
          expected_hash: string
          found_hash: string
        }[]
      }
    }
    Enums: {
      answer_status: "not_attempted" | "in_progress" | "completed"
      app_role:
        | "admin"
        | "teacher"
        | "student"
        | "district_manager"
        | "parent"
        | "game_player"
        | "super_admin"
      deletion_request_status: "pending" | "approved" | "denied" | "completed"
      difficulty_level: "easy" | "medium" | "hard"
      elimination_status: "active" | "eliminated"
      event_category:
        | "quiz"
        | "test"
        | "field_trip"
        | "guest_speaker"
        | "homework_due"
        | "project_presentation"
        | "parent_teacher_conference"
        | "other"
      match_status: "waiting" | "in_progress" | "completed"
      pilot_agreement_status:
        | "draft"
        | "sent"
        | "under_review"
        | "signed"
        | "active"
        | "expired"
        | "cancelled"
      prek_level_status:
        | "draft"
        | "ready_for_review"
        | "approved"
        | "deprecated"
      question_type: "question_answer" | "reading_comprehension" | "speaking"
      school_event_type:
        | "holiday"
        | "school_break"
        | "assembly"
        | "testing_day"
        | "early_dismissal"
        | "picture_day"
        | "other"
      tournament_status: "waiting" | "in_progress" | "completed"
      user_role:
        | "teacher"
        | "student"
        | "admin"
        | "district_admin"
        | "parent"
        | "game_player"
    }
    CompositeTypes: {
      classroom_leaderboard_entry: {
        student_id: string | null
        student_name: string | null
        avatar_url: string | null
        grade: number | null
        games_won: number | null
        games_played: number | null
        assignments_completed: number | null
        aura_avg_score: number | null
        total_score: number | null
      }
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
      answer_status: ["not_attempted", "in_progress", "completed"],
      app_role: [
        "admin",
        "teacher",
        "student",
        "district_manager",
        "parent",
        "game_player",
        "super_admin",
      ],
      deletion_request_status: ["pending", "approved", "denied", "completed"],
      difficulty_level: ["easy", "medium", "hard"],
      elimination_status: ["active", "eliminated"],
      event_category: [
        "quiz",
        "test",
        "field_trip",
        "guest_speaker",
        "homework_due",
        "project_presentation",
        "parent_teacher_conference",
        "other",
      ],
      match_status: ["waiting", "in_progress", "completed"],
      pilot_agreement_status: [
        "draft",
        "sent",
        "under_review",
        "signed",
        "active",
        "expired",
        "cancelled",
      ],
      prek_level_status: [
        "draft",
        "ready_for_review",
        "approved",
        "deprecated",
      ],
      question_type: ["question_answer", "reading_comprehension", "speaking"],
      school_event_type: [
        "holiday",
        "school_break",
        "assembly",
        "testing_day",
        "early_dismissal",
        "picture_day",
        "other",
      ],
      tournament_status: ["waiting", "in_progress", "completed"],
      user_role: [
        "teacher",
        "student",
        "admin",
        "district_admin",
        "parent",
        "game_player",
      ],
    },
  },
} as const
