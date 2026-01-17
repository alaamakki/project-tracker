# OMNIA Project Tracker TODO

## Current Tasks
- [x] Update project branding from "STG Meeting Tracker" to "OMNIA Project Tracker"
  - [x] Update page titles and meta tags
  - [x] Update header branding text
  - [x] Update document titles in exports
  - [x] Update any hardcoded references to "STG"

- [x] Implement Create New Project functionality
  - [x] Create project creation modal component
  - [x] Add form fields for project name, description, company, and lead
  - [x] Add initial items configuration
  - [x] Integrate with ProjectContext
  - [x] Test project creation workflow

- [x] Implement Project Deletion
  - [x] Add delete button to project detail page
  - [x] Create confirmation dialog component
  - [x] Implement deleteProject function in ProjectContext
  - [x] Clean up localStorage when project is deleted
  - [x] Redirect to dashboard after deletion

- [x] Implement Project Editing
  - [x] Add edit button to project detail page
  - [x] Create project edit modal (reuse ProjectCreateModal with edit mode)
  - [x] Implement updateProject function in ProjectContext
  - [x] Update localStorage when project is edited
  - [x] Test editing workflow

- [x] Implement Project Templates
  - [x] Create template selector in ProjectCreateModal
  - [x] Define template presets (Repair, Overhaul, Maintenance, Custom)
  - [x] Auto-fill form fields when template is selected
  - [x] Test template selection and customization

- [x] Implement Password Protection and Email OTP
  - [x] Create login page component
  - [x] Add password input and validation
  - [x] Store authentication state in localStorage
  - [x] Protect routes with authentication check
  - [x] Add logout functionality
  - [x] Add OTP generation logic
  - [x] Create OTP input component
  - [x] Implement OTP verification
  - [x] Add OTP expiration timer
  - [x] Add email input field
  - [x] Integrate email service for OTP delivery (simulated with alert)
  - [x] Update UI to hide OTP display
  - [x] Test complete email OTP flow

- [x] Integrate Real Email Service for OTP
  - [x] Create tRPC procedure for sending OTP emails
  - [x] Use Resend email service with API key
  - [x] Update AuthContext to call backend email service
  - [x] Remove alert-based OTP display (fallback kept for errors)
  - [x] Test real email delivery
  - [x] Add error handling for email failures

- [x] Implement Project Lock Feature
  - [x] Add isLocked field to Project type
  - [x] Add lockedBy and lockedAt metadata
  - [x] Create admin role system in AuthContext
  - [x] Add lock/unlock functions to ProjectContext
  - [x] Create Lock/Unlock toggle button (admin only)
  - [x] Add lock icon visual indicator on project cards
  - [x] Disable edit/delete buttons for locked projects
  - [x] Show lock status in project detail header
  - [x] Add permission checks before edit operations
  - [x] Test lock feature with admin and non-admin users

- [x] Implement AI Meeting Notes Parser
  - [x] Create backend tRPC procedure for AI parsing
  - [x] Use LLM to extract action items from meeting notes
  - [x] Parse item details (title, description, assignee, deadline)
  - [x] Create MeetingNotesParser UI component
  - [x] Add text input and file upload support
  - [x] Build action items preview interface
  - [x] Allow project assignment for each extracted item
  - [x] Integrate with ProjectContext to add items
  - [ ] Test with sample meeting notes

- [x] Implement Natural Language Search
  - [x] Create backend tRPC procedure for AI search
  - [x] Use LLM to understand conversational queries
  - [x] Parse search intent (status, assignee, project, date, priority)
  - [x] Filter items based on parsed criteria
  - [x] Create NaturalLanguageSearch UI component
  - [x] Add search bar with example queries
  - [x] Display search results with item details
  - [x] Add click-to-navigate to project detail
  - [ ] Test with various query types

- [x] Fix Vite HMR WebSocket Configuration
  - [x] Update vite.config.ts with proper HMR settings
  - [x] Configure WebSocket to work with proxy environment
  - [x] Test hot module replacement functionality

- [x] Enhance Project Tracking with Progress Indicators & Details
  - [x] Add progress indicator field (Improved, No Change, Worsened, Complete)
  - [x] Add follow-up date field to items
  - [x] Add owner/assignee field to items
  - [x] Add previous status field for comparison
  - [x] Create expandable detail sections UI
  - [x] Add Progress Summary section with icon
  - [x] Add What We Achieved section with checkmark
  - [x] Add What We Didn't Achieve section with X mark
  - [x] Add Next Steps section with target icon
  - [x] Implement expand/collapse functionality
  - [x] Add rich notes with WHY, IMPACT, RISK fields
  - [x] Update item display with progress symbols
  - [x] Test all enhanced tracking features

- [x] Implement Export to Excel/PDF
  - [x] Install required dependencies (xlsx)
  - [x] Create export utility functions
  - [x] Generate Excel file with all tracking details
  - [x] Generate PDF file with formatted table and sections
  - [x] Add Export buttons to ProjectDetail page
  - [x] Implement file download functionality
  - [ ] Test Excel export with sample data
  - [ ] Test PDF export with sample data

- [x] Implement Dashboard Analytics Widgets
  - [x] Install charting library (recharts)
  - [x] Create analytics calculation utilities
  - [x] Build Project Health Score widget
  - [x] Build Completion Trends chart
  - [x] Build Blocked Items Distribution chart
  - [x] Build Team Workload chart
  - [x] Build Status Distribution widget
  - [x] Create responsive grid layout for widgets
  - [x] Add interactive tooltips and legends
  - [ ] Test analytics with real project data

- [x] Implement Date Range Filter for Analytics
  - [x] Add date range state management
  - [x] Create date range picker component with presets
  - [x] Add Last 7 Days preset
  - [x] Add Last 30 Days preset
  - [x] Add Last 3 Months preset
  - [x] Add All Time option
  - [x] Update analytics calculations to filter by date
  - [x] Filter items based on followUpDate
  - [x] Update all charts to reflect filtered data
  - [ ] Test date range filtering with various periods

- [x] Implement Trend Comparison View
  - [x] Create historical health score tracking system
  - [x] Generate sample historical data for demonstration
  - [x] Build line chart component for health score trends
  - [x] Add multiple project lines with different colors
  - [x] Implement period-over-period comparison
  - [x] Calculate current vs previous period metrics
  - [x] Add trend indicators (improving/stable/declining)
  - [x] Create comparison summary cards
  - [x] Integrate trend view into analytics dashboard
  - [ ] Test trend comparison with date range filters

- [ ] Implement Mobile-Optimized View
  - [ ] Create responsive hamburger menu for mobile navigation
  - [ ] Add slide-out drawer for mobile menu
  - [ ] Implement collapsible chart sections with accordion
  - [ ] Add expand/collapse all button for analytics
  - [ ] Optimize touch targets (minimum 44x44px)
  - [ ] Increase button sizes and spacing on mobile
  - [ ] Simplify table layout for mobile screens
  - [ ] Add horizontal scroll for wide tables
  - [ ] Optimize project cards for mobile stacking
  - [ ] Test on various mobile screen sizes

- [x] Implement Audio Meeting Transcription
  - [x] Create backend tRPC procedure for audio transcription
  - [x] Integrate Whisper API for speech-to-text
  - [x] Upload audio file to S3 storage
  - [x] Transcribe audio to text
  - [x] Create audio upload UI component
  - [x] Add file picker for audio files (MP3, WAV, WebM, M4A)
  - [x] Add file size validation (16MB limit)
  - [x] Show transcription progress indicator
  - [x] Connect transcription output to meeting notes parser
  - [x] Auto-populate parser with transcribed text
  - [x] Test complete audio-to-items workflow

## AI Helper Features (NEW)
- [x] Create Smart Assistant chat interface component
- [x] Implement AI backend for project management insights (suggest next steps, analyze blockers, generate agendas)
- [x] Create floating AI icon with contextual tips
- [x] Integrate contextual tips system that detects current page/section
- [x] Add AI Assistant button to dashboard and project detail pages
- [x] Test AI helper functionality across different scenarios

## Voice Command Interface (NEW)
- [x] Add voice input button to Smart Assistant
- [x] Implement Web Speech API integration
- [x] Add visual feedback for listening state
- [x] Implement auto-send for voice commands
- [x] Add error handling for unsupported browsers
- [x] Test voice commands with various queries

## Multi-Language Voice Support (NEW)
- [x] Connect voice recognition to language context (EN/RU/FR)
- [x] Update speech recognition language dynamically based on selected language
- [x] Test voice commands in English
- [x] Test voice commands in Russian
- [x] Test voice commands in French

## Login Page Layout Improvement (NEW)
- [x] Center "Source of Truth" text
- [x] Move "by TAQA - 2026" below "Source of Truth"

## Login Page Font Size Adjustment (NEW)
- [x] Make "by TAQA - 2026" font smaller than "Source of Truth"

## TOM Logo Integration (NEW)
- [x] Copy TOM logos to project public assets folder
- [x] Replace lock icon with official TOM logo on login page
- [x] Add modern TOM icon logo to dashboard header
- [x] Test logo display on both pages

## PDF Export Branding (NEW)
- [x] Find all PDF export functions in the project
- [x] Add TOM logo to PDF headers
- [x] Add company details (name, contact info) to PDF headers
- [x] Test PDF exports with branding

## Fix Edit Mode Dropdown Issue (NEW)
- [x] Investigate empty dropdown in edit mode
- [x] Add Progress Indicator options (Improved, No Change, Worsened, Complete)
- [x] Add Owner and Follow-up Date fields to edit form
- [x] Ensure dropdowns are properly populated when Edit Mode is activated
- [x] Test editing functionality with all dropdown options

## Add Edit Functionality for Content Sections (NEW)
- [x] Add "Edit" button to Progress Summary section
- [x] Add "Edit" button to What We Achieved section with add/remove bullet points
- [x] Add "Edit" button to What We Didn't Achieve section with add/remove bullet points and WHY/IMPACT/RISK editing
- [x] Create edit forms for Progress Summary section
- [ ] Implement save functionality for content updates
- [ ] Test editing Progress Summary section
- [x] Add edit functionality to Next Steps section with add/remove bullet points and backup plan editing
- [x] Improve table layout to handle long text with proper wrapping and professional column widths
- [x] Show all four content sections even when empty with 'Add' buttons for content creation
- [x] Update database schema with start_date, target_date, team fields
- [x] Create many-to-many relationship for multiple owners
- [x] Update backend tRPC procedures for new fields
- [x] Create avatar component for multiple owners
- [x] Update table UI with progress indicators and schedule status badges
- [x] Add expected progress calculation logic
- [x] Write tests for date-based progress tracking
- [x] Create DiscussionItemForm component with all fields
- [x] Add date pickers for start and target dates
- [x] Add team dropdown selection
- [x] Add multi-owner selection with user search
- [x] Integrate form into ProjectDetail page for create/edit
- [x] Test form validation and submission
- [x] Update table columns to include Start Date, Target Date, Team, Schedule Status
- [x] Replace progress display with ProgressBar component showing expected vs actual
- [x] Replace owner display with AvatarStack component for multiple owners
- [x] Add ScheduleStatusBadge to show on track/at risk/delayed/ahead status
- [x] Add TeamBadge next to owner names
- [x] Update EnhancedItemRow to use new components
- [x] Fix table layout CSS issue causing vertical text display
- [x] Fix projectId type conversion error (NaN) in tRPC API calls
- [x] Fix EnhancedItemRow to properly display AvatarStack for owners
- [x] Fix EnhancedItemRow to properly display ProgressBar with expected progress
- [x] Fix EnhancedItemRow to properly display ScheduleStatusBadge
- [x] Fix EnhancedItemRow to properly display TeamBadge
- [x] Add Edit button to each table row
- [x] Add Delete button to each table row
- [x] Update database schema to store Owner as object {id, name, initials, department}
- [x] Update backend CRUD to persist Owner object properly
- [x] Simplify updateDiscussionItem to use owner JSON field
- [x] Simplify getDiscussionItemsByProject to return owner from JSON field
- [ ] Revert table columns to approved layout (Discussion Item, Start Date, Target Date, Progress, Schedule Status, Owner, Follow-up Date)
- [ ] Bind table UI to persisted database data instead of mock data
- [ ] Connect Edit button to open form and update database
- [ ] Connect Delete button to delete from database with confirmation
- [ ] Test: Edit Owner → Save → Refresh → Owner persists
- [ ] Test: Add task → Save → Refresh → Task persists
- [ ] Test: Delete task → Save → Refresh → Task deleted
- [x] Fix TypeScript error in routers.ts (createDiscussionItem signature change)
- [x] Implement responsive card layout for mobile (<768px)
- [x] Keep approved table layout for desktop (≥1024px)
- [x] Test responsive behavior on mobile emulator
- [ ] Test data persistence works in both mobile and desktop views
- [x] Verify current state on production URL (https://3000-irvf1ok4rvdxpnfn3bebj-89d7c435.us2.manus.computer/project/project-1)
- [ ] Replace mock data with database queries in ProjectDetail
- [ ] Wire Edit button to open DiscussionItemForm with database data
- [ ] Wire Delete button to delete from database with confirmation
- [ ] Test Add task → Save → Refresh → Verify task persists
- [ ] Test Edit Owner → Save → Refresh → Verify Owner persists
- [ ] Test Delete task → Confirm → Refresh → Verify task deleted
- [x] Fix Edit mode - replace mock data with tRPC database queries
- [x] Fix Edit button - wire to open form and save to database
- [x] Fix Delete button - wire to database delete mutation with confirmation
- [ ] Fix Add button - ensure it saves to database
- [ ] Test: Edit row → Save → Refresh → Verify changes persist
- [ ] Test: Add new task → Save → Refresh → Verify task exists
- [ ] Test: Delete task → Confirm → Refresh → Verify task gone
- [ ] Test: Edit Progress Summary → Save → Refresh → Verify persists
- [x] Create database seeder script with 5-10 realistic discussion items
- [x] Run seeder and verify data appears in production URL
