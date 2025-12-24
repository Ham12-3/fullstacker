const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Create a new PDF document
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 60, right: 60 },
  bufferPages: true,
  info: {
    Title: 'PromptSite Application Overview',
    Author: 'PromptSite Team',
    Subject: 'Application Documentation'
  }
});

// Pipe to a file
const outputPath = path.join(outputDir, 'promptsite-overview.pdf');
doc.pipe(fs.createWriteStream(outputPath));

// Colours
const primaryColour = '#1e40af';
const textColour = '#1f2937';
const lightGrey = '#6b7280';

// Helper function for section headers
function sectionHeader(text) {
  doc.moveDown(1);
  doc.fontSize(16).fillColor(primaryColour).font('Helvetica-Bold').text(text);
  doc.moveDown(0.5);
  doc.fontSize(11).fillColor(textColour).font('Helvetica');
}

// Helper function for sub-headers
function subHeader(text) {
  doc.moveDown(0.5);
  doc.fontSize(12).fillColor(primaryColour).font('Helvetica-Bold').text(text);
  doc.moveDown(0.3);
  doc.fontSize(11).fillColor(textColour).font('Helvetica');
}

// Helper function for paragraphs
function paragraph(text) {
  doc.fontSize(11).fillColor(textColour).font('Helvetica').text(text, {
    align: 'justify',
    lineGap: 3
  });
  doc.moveDown(0.5);
}

// Helper function for bullet points
function bulletPoint(text) {
  doc.fontSize(11).fillColor(textColour).font('Helvetica').text(`• ${text}`, {
    indent: 20,
    lineGap: 2
  });
}

// Title Page
doc.fontSize(32).fillColor(primaryColour).font('Helvetica-Bold').text('PromptSite', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(18).fillColor(lightGrey).font('Helvetica').text('Application Overview', { align: 'center' });
doc.moveDown(2);
doc.fontSize(12).fillColor(textColour).text('An AI-Powered Website Builder', { align: 'center' });
doc.moveDown(4);

// Introduction
sectionHeader('What is PromptSite?');
paragraph('PromptSite is an AI-powered website builder that lets users create fully working websites by simply describing what they want in plain English. Instead of writing code or learning complicated design tools, users chat with an AI assistant that builds their website for them.');

paragraph('The application uses Google Gemini AI to understand what users want and generate clean, professional HTML, CSS and JavaScript code. Users can then refine their website through a chat interface, asking for changes like "make the header blue" or "add a contact form".');

// Main Features
sectionHeader('Main Features');

subHeader('AI Website Generation');
paragraph('Users describe their website in a text prompt, and the AI creates a complete, responsive website. The generated code follows modern web standards and works well on all devices, from mobile phones to desktop computers.');

subHeader('Chat-Based Editing');
paragraph('After the initial website is created, users can ask the AI to make changes through a simple chat interface. There is no need to understand code. Just describe what you want changed, and the AI updates the website accordingly.');

subHeader('Live Preview');
paragraph('As changes are made, users see their website update in real time. The preview panel shows exactly how the site will look on different devices, with toggles for desktop, tablet and mobile views.');

subHeader('Version History');
paragraph('Every change creates a new version of the website. Users can view past versions, compare changes and restore previous versions if needed. This means nothing is ever lost, and users can experiment freely.');

subHeader('Project Management');
paragraph('Users can organise their websites into projects, mark favourites, archive old projects and search through their work. A dashboard shows all projects at a glance with usage statistics.');

subHeader('Team Collaboration');
paragraph('PromptSite supports teams with role-based access control. Organisation owners can invite team members and assign roles such as Admin, Editor or Viewer. Each role has different permissions, ensuring the right people can make the right changes.');

subHeader('Multi-Environment Deployment');
paragraph('Websites can be published to different environments: Preview for testing, Staging for review, and Production for the live site. Each environment can have its own settings and domain.');

subHeader('Audit Logging');
paragraph('All actions in the system are logged for security and accountability. Team leaders can see who made what changes and when, helping with compliance and troubleshooting.');

// How It Works
doc.addPage();
sectionHeader('How It Works');

subHeader('Step 1: Create an Account');
paragraph('New users sign up with their email and password, or use Google sign-in for convenience. Each user gets their own organisation workspace where they can create projects and invite team members.');

subHeader('Step 2: Start a New Project');
paragraph('Creating a website starts with a guided wizard. Users first write a description of what they want, such as "a bakery website with a menu page and online ordering". They then choose brand settings including colours, fonts and tone.');

subHeader('Step 3: AI Generation');
paragraph('Once the user submits their prompt, the AI gets to work. It analyses the request, considers the brand settings, and generates complete HTML, CSS and JavaScript code. This usually takes just a few seconds.');

subHeader('Step 4: Refine Through Chat');
paragraph('The generated website appears in a live preview. Users can then chat with the AI to make changes. Each request creates a new version, so users can always go back if they do not like a change.');

subHeader('Step 5: Publish');
paragraph('When the website is ready, users publish it with one click. They can choose which environment to publish to and configure domain settings. The deployment history shows all past publications.');

// Technology Stack
sectionHeader('Technology Stack');

subHeader('Frontend');
bulletPoint('Next.js 16 with App Router for fast, modern web applications');
bulletPoint('React 19 with Server Components for efficient rendering');
bulletPoint('Tailwind CSS 4 for responsive, utility-first styling');
bulletPoint('TypeScript 5 for type-safe code');
doc.moveDown(0.5);

subHeader('Backend');
bulletPoint('Node.js with Next.js API Routes for server logic');
bulletPoint('SQLite 3 database for reliable data storage');
bulletPoint('Google Generative AI (Gemini) for website generation');
bulletPoint('AWS S3 for storing generated website files');
doc.moveDown(0.5);

subHeader('Security');
bulletPoint('Session-based authentication with secure cookies');
bulletPoint('Optional two-factor authentication using TOTP');
bulletPoint('Role-based access control with four permission levels');
bulletPoint('Password hashing with scrypt and random salt');

// Project Structure
doc.addPage();
sectionHeader('Project Structure');

paragraph('The codebase is organised into clear sections:');

subHeader('Database Layer');
paragraph('Handles all data storage using SQLite. Tables include users, sessions, organisations, memberships, projects, project versions and audit events. Helper functions make it easy to create, read, update and delete records.');

subHeader('Authentication');
paragraph('Manages user sign-in, sign-up and session handling. Includes password hashing, session creation and optional two-factor authentication support.');

subHeader('AI Generation');
paragraph('Connects to Google Gemini AI to generate and update website code. Includes a carefully written system prompt that ensures the AI produces clean, accessible, responsive code.');

subHeader('Storage');
paragraph('Uploads generated files to AWS S3 for reliable cloud storage. Organises files by project and version, making it easy to retrieve and publish websites.');

subHeader('Access Control');
paragraph('Implements role-based permissions. The system supports four roles: Owner, Admin, Editor and Viewer. Each role has specific permissions for what actions they can perform.');

subHeader('User Interface');
paragraph('React components provide the user experience. Key areas include the authentication pages, project dashboard, creation wizard, builder workspace and deployment management.');

// User Roles
sectionHeader('User Roles and Permissions');

paragraph('PromptSite uses four roles to control what users can do:');

bulletPoint('Owner: Full control over the organisation and all projects. Can manage billing, invite members and delete the organisation.');
bulletPoint('Admin: Can manage projects and team members, but cannot delete the organisation or change billing settings.');
bulletPoint('Editor: Can create and edit projects, but cannot manage team members or organisation settings.');
bulletPoint('Viewer: Can only view projects and their content. Cannot make any changes.');

doc.moveDown(0.5);
paragraph('This role system ensures that sensitive actions are protected while still allowing team members to collaborate effectively.');

// Conclusion
sectionHeader('Summary');
paragraph('PromptSite makes website creation accessible to everyone. By combining AI technology with a simple chat interface, it removes the technical barriers that often stop people from building websites. Whether you are a small business owner, a creative professional or someone with an idea, PromptSite helps you bring your vision to life without writing a single line of code.');

paragraph('The application is built on modern, reliable technology and includes features that professional teams need, such as version control, access control and audit logging. It is designed to grow with users, from a single personal project to a full team workflow.');

// Footer on each page
const range = doc.bufferedPageRange();
for (let i = 0; i < range.count; i++) {
  doc.switchToPage(i);
  doc.fontSize(9).fillColor(lightGrey).text(
    `PromptSite Application Overview | Page ${i + 1}`,
    60,
    doc.page.height - 40,
    { align: 'center', width: doc.page.width - 120 }
  );
}

// Finalise the PDF
doc.end();

console.log(`PDF created successfully: ${outputPath}`);
