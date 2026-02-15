# Tracer ADG - Automated Data Governance

**Department of Defense Data Governance Platform**

A comprehensive workflow and artifact management system for DoD data governance processes including Privacy Impact Assessments, Data Sharing Agreements, Policies, and Authorization to Operate workflows.

---

## 🚀 Quick Deploy to Vercel (Easiest - 5 Minutes)

### Option 1: Web Interface (No Command Line)

1. **Sign up** at [vercel.com](https://vercel.com) (free account)
2. **Click "Add New Project"**
3. **Import Git Repository** or **upload this folder directly**
4. Vercel auto-detects React + Vite
5. **Click Deploy**
6. Get your URL: `your-tracer-adg.vercel.app`

### Option 2: Command Line

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to this folder
cd tracer-adg

# Install dependencies
npm install

# Deploy to Vercel
vercel

# Follow prompts, get instant URL
```

---

## 🏗️ Local Development

### Prerequisites
- Node.js 16+ ([download here](https://nodejs.org))
- npm (comes with Node.js)

### Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to: http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output in /dist folder
```

---

## 🌐 Other Hosting Options

### Netlify (Free)
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder after running `npm run build`
3. Get URL: `your-tracer-adg.netlify.app`

### GitHub Pages (Free)
1. Create GitHub repo
2. Push code
3. Enable GitHub Pages in repo settings
4. Deploy from main branch

### AWS Amplify (Free Tier)
1. Sign up at AWS
2. Create new Amplify app
3. Connect to GitHub or upload code
4. Auto-deploys on push

### Cloudflare Pages (Free)
1. Sign up at [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect GitHub repo
3. Auto-deploys with global CDN

---

## 📦 What's Included

### Features
- ✅ **Workflow Management** - Track governance processes through stages
- ✅ **Artifact Repository** - Manage PIAs, DSAs, policies, ATOs
- ✅ **Dashboard Analytics** - Real-time status and metrics
- ✅ **Search & Filter** - Quick access to workflows and documents
- ✅ **Persistent Storage** - Data saves to browser localStorage
- ✅ **CRUD Operations** - Create, read, update, delete workflows
- ✅ **Stage Progression** - Advance workflows through approval stages
- ✅ **Classification Handling** - Support for UNCLASSIFIED through TOP SECRET

### Workflow Types Supported
- Data Sharing Agreements (DSA)
- Privacy Impact Assessments (PIA)
- Policy Development
- Authorization to Operate (ATO)

### Built With
- React 18
- Vite (build tool)
- Tailwind CSS
- Lucide Icons
- localStorage for data persistence

---

## 🔧 Configuration

### Change Branding
Edit `src/App.jsx`:
```jsx
// Line ~280 - Header
<h1>Your Custom Name</h1>

// Line ~900 - Footer
<p>Your Organization • Custom Text</p>
```

### Add New Workflow Types
Edit `src/App.jsx`:
```jsx
// Line ~40 - Add to workflowStages object
const workflowStages = {
  'Your New Type': ['Stage1', 'Stage2', 'Stage3']
}
```

### Customize Classification Levels
Edit classification options in forms (lines ~650, ~780)

---

## 📊 Sample Data

The application comes pre-loaded with 5 sample workflows demonstrating:
- F-35 Data Sharing Initiative (SECRET)
- AI/ML Training Data Policy (UNCLASSIFIED)
- Logistics System ATO (CUI)
- Coalition Intelligence Sharing (TOP SECRET)
- Medical Records PIA (CUI)

All sample data can be deleted and new workflows created.

---

## 🔐 Security Notes

**⚠️ IMPORTANT - PROTOTYPE ONLY:**

This is a **prototype demonstration** using client-side storage:
- Data stored in **browser localStorage** (not encrypted)
- **NO authentication/authorization** implemented
- **NOT suitable** for actual classified information
- **For demonstration purposes only**

### For Production Deployment:
- Implement proper authentication (CAC, PIV, Active Directory)
- Use encrypted backend database (not localStorage)
- Apply security controls (FedRAMP, DISA STIGs)
- Conduct security assessment & authorization
- Implement audit logging
- Use DoD-approved hosting (AWS GovCloud, Azure Government, etc.)

---

## 💡 Usage Tips

### Adding a Workflow
1. Click **"New Workflow"** button
2. Fill required fields (marked with *)
3. System auto-assigns workflow ID
4. Workflow starts at "Initiation" stage

### Advancing Workflows
1. Click **"Advance"** button on any workflow
2. Moves to next stage in the workflow type's progression
3. Progress percentage increases automatically
4. Status updates when reaching approval/implementation

### Uploading Artifacts
1. Click **"Upload Artifact"**
2. Select associated workflow
3. Set classification and metadata
4. Artifact links to workflow automatically

### Resetting Data
Clear browser localStorage to reset to sample data:
```javascript
// In browser console:
localStorage.clear()
// Then refresh page
```

---

## 🤝 Support & Feedback

For questions or issues:
- Review this README
- Check browser console for errors
- Ensure Node.js 16+ installed
- Try `npm install` again if dependencies fail

---

## 📄 License

For Official Use Only - Department of Defense  
Prototype v1.0

---

## 🚀 Next Steps for Production

1. **Backend Development**
   - RESTful API or GraphQL
   - PostgreSQL/Oracle database
   - Authentication service (OAuth 2.0, SAML)

2. **Security Enhancements**
   - CAC/PIV authentication
   - Role-based access control (RBAC)
   - Encryption at rest and in transit
   - Audit logging

3. **Integration**
   - Active Directory / LDAP
   - Document management systems
   - Email notifications
   - Workflow automation

4. **Compliance**
   - FedRAMP authorization
   - DISA STIG compliance
   - IL4/IL5 certification
   - 508 accessibility compliance

---

**Deployed successfully?** Share your URL with stakeholders to gather feedback!
