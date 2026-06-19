export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      courses: {
        Row: {
          id: string
          title: string
          progress: number
          icon_name: string
            created_at: string | null
        }
        Insert: {
          id?: string
          title: string
          progress: number
          icon_name: string
            created_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          progress?: number
          icon_name?: string
            created_at?: string | null
        }
      }
    }
  }
}