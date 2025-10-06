// Database module
mod database;

use database::*;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_sql::Builder::default().build())
        .invoke_handler(tauri::generate_handler![
            greet,
            // Chore commands
            get_all_chores,
            get_chore_by_id,
            create_chore,
            update_chore,
            delete_chore,
            archive_chore,
            // Completion commands
            get_completions_by_date,
            get_completions_by_chore,
            create_completion,
            delete_completion,
            // Schedule state commands
            get_schedule_state,
            update_schedule_state,
            get_overdue_chores,
            // Settings commands
            get_setting,
            get_all_settings,
            update_setting,
            // Progress commands
            get_progress_snapshot,
            create_progress_snapshot,
            calculate_daily_progress,
            // Category commands
            get_all_categories,
            create_category,
            update_category,
            delete_category,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
