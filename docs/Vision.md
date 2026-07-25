# Project Vision: Invoice Scanner Demo

## Project Vision
An interactive web demonstration showcasing AI-powered document data extraction with visual annotation and real-time bounding box feedback. The demo illustrates how AI can read, extract, and validate structured financial and business document data (invoices, receipts, purchase orders) to eliminate manual data entry.

## Target Users
- Finance Managers and Accounting Leads
- Accounts Payable (AP) Teams
- Procurement Officers and Supply Chain Managers
- Bookkeepers
- Prospective Enterprise Clients evaluating AI Document AI solutions

## User Problems
- **Time-Consuming Manual Entry**: Accounts payable teams spend 5–10 minutes per document manually identifying and entering fields into accounting software.
- **High Error Rates**: Manual processing leads to data entry errors, such as transposed numbers, incorrect tax rates, or missed line items.
- **Repetitive Workload**: Processing repetitive monthly invoices drains productivity from high-value financial analysis.
- **Lack of AI Transparency**: Stakeholders are often hesitant to adopt "black box" AI solutions without visible verification of where data originated on the source document.

## Product Goals
- **Demonstrate Data Extraction Accuracy**: Accurately extract header fields, line item details, and totals from business documents.
- **Provide Visual Transparency ("X-Ray Vision")**: Interactively link extracted data fields with SVG bounding box overlays on source document images upon hover or tap.
- **Automate Math & Rule Validation**: Perform real-time validation checks (e.g., item sum matching subtotal, tax rate verification) with visual pass/fail indicators.
- **Offer Live AI Free-Text Extraction**: Allow users to paste arbitrary document text to experience live structured AI extraction powered by an LLM.
- **Provide Export Capabilities**: Support single-click CSV and JSON downloads of extracted data for downstream system compatibility.

## Core Capabilities
- **Sample Document Library**: Pre-loaded realistic sample documents representing distinct formats (UK Business Invoice, Retail Receipt, International Purchase Order, and an Invoice with deliberate calculation errors).
- **Interactive Bounding Box Overlay**: Synchronized bidirectional interaction between data fields in the extraction panel and SVG bounding box highlights on document images.
- **Structured Extraction Panel**: Organized view displaying header metadata, line item tables, financial totals, and validation check results.
- **Live Text Extraction Sandbox**: Interactive text box allowing visitors to input unstructured invoice text and retrieve structured JSON extractions via LLM processing.
- **Multi-Device Responsive Experience**: Optimized side-by-side layout for desktop and tablet, and stacked mobile view with touch-friendly pinch/zoom and tap-toggle features.

## Success Metrics
- Immediate visual understanding of AI extraction capability by prospective clients.
- Seamless interaction across Desktop, Tablet, and Mobile browser viewports.
- 100% accuracy of pre-computed sample extractions and automated validation checks.

## Business Model
- Showcase / Technical Sales Demo for AvailLogic Document AI service offerings under the `document.availlogic.com` subdomain.

## Out-of-Scope
- User authentication, account management, or cloud storage of user documents.
- Direct API push integrations into external accounting platforms (e.g., Xero, QuickBooks, SAP).
- File upload processing for arbitrary user image files in Phase 1 (live extraction in Phase 1 is limited to single-page text input, while image interaction relies on curated static single-page samples; custom image upload is slated for Phase 2).
- Lead capture forms, sales popups, or marketing call-to-action (CTA) widgets.
