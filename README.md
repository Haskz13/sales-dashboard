# Training Sales Intelligence Platform

A comprehensive AI-powered sales intelligence platform for training consultants, designed to work as a Claude artifact.

## Features

### 🎯 Course Intelligence
- **Client Profile Management**: Save and manage client contacts with detailed profiles
- **AI-Powered Recommendations**: Generate strategic course recommendations based on client role and organization
- **Learning Path Planning**: Create customized learning journeys with timing and pricing
- **Team Expansion Opportunities**: Identify team training opportunities with business impact analysis

### 📊 Event Tracking
- **Training Event Management**: Track confirmed training events with revenue and progress
- **Task Management**: Monitor preparation tasks with completion tracking
- **HubSpot Integration**: Direct links to HubSpot records for seamless CRM integration

### 🎯 Bid Management
- **Pipeline Tracking**: Monitor bids through different stages (Initial Contact → Won/Lost)
- **Probability Assessment**: Track win probability with visual progress indicators
- **Task Management**: Manage bid-related tasks with completion tracking
- **Deadline Monitoring**: Track days remaining with color-coded urgency indicators

### 📧 Email Templates
- **"Spoken To" Follow-ups**: Professional post-call emails with booking urgency
- **Cold Outreach**: Consultative outreach focused on value and industry insights
- **One-Click Copy**: Copy formatted emails directly to clipboard

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Open the Application**
   Simply open `index.html` in your web browser

2. **No Installation Required**
   The application runs entirely in the browser with no server setup needed

### Usage

1. **Course Intelligence Tab**
   - Fill in client profile (Name, Title, Organization, Initial Course Interest, Urgency)
   - Click "Generate Recommendations" to get AI-powered course suggestions
   - Save contacts for future reference
   - View strategic learning paths and team expansion opportunities

2. **Event Tracking Tab**
   - Monitor confirmed training events
   - Track task completion progress
   - View revenue and scheduling information

3. **Bid Management Tab**
   - Track sales pipeline through different stages
   - Monitor win probability and deadlines
   - Manage bid-related tasks

4. **Email Templates Tab**
   - Generate personalized follow-up emails after calls
   - Create cold outreach emails with industry insights
   - Copy formatted emails to clipboard

## Demo Data

The application includes mock data to demonstrate functionality:
- Sample course recommendations for ITIL 4 Foundation
- Strategic learning paths with timing and pricing
- Team expansion opportunities with business impact analysis

## Technical Details

- **Framework**: React 18 with functional components and hooks (via CDN)
- **Styling**: Tailwind CSS for responsive design (via CDN)
- **Icons**: Custom emoji-based icon system for artifact compatibility
- **State Management**: React useState and useMemo for local state
- **Artifact Compatibility**: Designed to work seamlessly as a Claude artifact
- **No Build Process**: Runs directly in browser without compilation

## File Structure

```
sales-dashboard/
├── index.html              # Standalone HTML application
├── training-sales-intelligence.tsx  # Original React component (for reference)
└── README.md              # This file
```

## Notes for Claude Artifact Usage

This application is designed to work as a Claude artifact with the following considerations:

- **Mock API Responses**: The course recommendations use mock data to demonstrate functionality without requiring external API calls
- **Self-Contained**: All dependencies are included and the application runs independently
- **No External Dependencies**: The application doesn't require API keys or external services to function
- **Demo Mode**: The application operates in demo mode with realistic sample data

## Support

For questions or issues with this Claude artifact, please refer to the artifact documentation or contact the development team. 