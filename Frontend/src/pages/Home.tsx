/**
 * ============================================================================
 * HOMEPAGE - LADAKH-SPECIFIC
 * ============================================================================
 * 
 * Purpose: Main landing page for the RTI platform, specifically configured
 *          for Ladakh state.
 * 
 * State Usage: Ladakh (active) - This is the primary homepage
 * 
 * Key Features:
 * - Hardcoded to use Ladakh state data
 * - Uses lazy-loaded Ladakh-specific components
 * - Implements conversion-first layout with trust signals
 * - Comprehensive SEO optimization with structured data
 * 
 * Component Structure (in order):
 * 1. Hero section (headline, value proposition, primary CTA)
 * 2. Trust signals (applications filed, experience, credibility)
 * 3. Booking/consultation form
 * 4. Why FileMyRTI (platform benefits)
 * 5. Final CTA section
 * 6. Service cards (interactive two-column layout)
 * 7. How RTI filing works (step-by-step process)
 * 8. Testimonials
 * 9. WhatsApp help section
 * 10. Departments covered (auto-sliding carousel)
 * 11. RTI Templates section
 * 12. FAQ section
 * 
 * Performance:
 * - All components are lazy-loaded with Suspense boundaries
 * - Uses useDeferredValue for non-critical state updates
 * - Static data fallback ensures immediate rendering
 * 
 * Used by: Ladakh (homepage route "/")
 * ============================================================================
 */

import React, { lazy, Suspense, useDeferredValue } from 'react';
import { Helmet } from 'react-helmet-async';
import { useStateData } from '../hooks/useStateData';
import { LazyChatbot } from '../components/common/LazyChatbot';

// ====== COMMON COMPONENTS (Lazy Loaded) ======
const Navbar = lazy(() => import('../components/common/Navbar').then(m => ({ default: m.Navbar })));
const Footer = lazy(() => import('../components/common/Footer').then(m => ({ default: m.Footer })));

// ====== LADAKH-SPECIFIC COMPONENTS (Lazy Loaded) ======
// All Ladakh components are state-specific and used only on homepage
const RajasthanHero = lazy(() => import('../components/rajasthan/RajasthanHero').then(m => ({ default: m.RajasthanHero })));
const RajasthanTrustStrip = lazy(() => import('../components/rajasthan/RajasthanTrustStrip').then(m => ({ default: m.RajasthanTrustStrip })));
const RajasthanDepartmentsCoveredSection = lazy(() => import('../components/rajasthan/RajasthanDepartmentsCoveredSection').then(m => ({ default: m.RajasthanDepartmentsCoveredSection })));
const RajasthanFinalCTASection = lazy(() => import('../components/rajasthan/RajasthanFinalCTASection').then(m => ({ default: m.RajasthanFinalCTASection })));
const RajasthanWhyFileRTISection = lazy(() => import('../components/rajasthan/RajasthanWhyFileRTISection').then(m => ({ default: m.RajasthanWhyFileRTISection })));
const RajasthanComprehensiveForm = lazy(() => import('../components/rajasthan/RajasthanComprehensiveForm').then(m => ({ default: m.RajasthanComprehensiveForm })));
const RajasthanEnhancedHowItWorks = lazy(() => import('../components/rajasthan/RajasthanEnhancedHowItWorks').then(m => ({ default: m.RajasthanEnhancedHowItWorks })));
const RajasthanEnhancedDepartments = lazy(() => import('../components/rajasthan/RajasthanEnhancedDepartments').then(m => ({ default: m.RajasthanEnhancedDepartments })));
const RajasthanEnhancedFAQ = lazy(() => import('../components/rajasthan/RajasthanEnhancedFAQ').then(m => ({ default: m.RajasthanEnhancedFAQ })));
const RajasthanEnhancedTestimonials = lazy(() => import('../components/rajasthan/RajasthanEnhancedTestimonials').then(m => ({ default: m.RajasthanEnhancedTestimonials })));
const RajasthanWhatsAppHelp = lazy(() => import('../components/rajasthan/RajasthanWhatsAppHelp').then(m => ({ default: m.RajasthanWhatsAppHelp })));
const RajasthanEnhancedServices = lazy(() => import('../components/rajasthan/RajasthanEnhancedServices').then(m => ({ default: m.RajasthanEnhancedServices })));

export const Home: React.FC = () => {
  // ====== STATE DATA MANAGEMENT ======
  // Homepage is hardcoded to Ladakh state
  const { stateData, isLoading } = useStateData('ladakh');
  
  // Defer non-critical state updates to reduce Total Blocking Time (TBT)
  const deferredStateData = useDeferredValue(stateData);

  // Show minimal loading state only if no static data available
  if (isLoading && !stateData) {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <main className="flex-grow flex items-center justify-center bg-gray-50">
            <div className="text-center px-4">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <LazyChatbot />
        </div>
      </>
    );
  }

  // Fallback if stateData is null (shouldn't happen with static data)
  // Use stateData for the check, deferredStateData might be null initially
  if (!stateData) {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <main className="flex-grow flex items-center justify-center bg-gray-50">
            <div className="text-center px-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Unable to load state data</h1>
              <p className="text-gray-600">Please try again later.</p>
            </div>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <LazyChatbot />
        </div>
      </>
    );
  }

  // ====== DATA PREPARATION ======
  // Use stateData for rendering (deferredStateData might be null initially)
  const dataToUse = deferredStateData || stateData;

  // ====== SEO METADATA ======
  const pageTitle = `File RTI Online in Ladakh - FileMyRTI`;
  const pageDescription = `File RTI online in Ladakh with FileMyRTI. Get expert-drafted RTI applications and appeals for Ladakh Government departments, Secretariat and district offices from home.`;
  const canonicalUrl = typeof window !== 'undefined' ? window.location.href : `https://filemyrti.com/`;
  const ogImage = `https://filemyrti.com/src/assets/icons/logo.webp`;

  // ====== STRUCTURED DATA (JSON-LD) ======
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FileMyRTI",
    "url": "https://filemyrti.com",
    "logo": "https://filemyrti.com/src/assets/icons/logo.webp",
    "description": pageDescription,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "sameAs": [],
    "areaServed": {
      "@type": "State",
      "name": dataToUse.name
    },
    "serviceType": "RTI Filing Service",
    "offers": {
      "@type": "Offer",
      "description": "RTI Filing Services",
      "areaServed": dataToUse.name
    }
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://filemyrti.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `RTI in ${dataToUse.name}`,
        "item": canonicalUrl
      }
    ]
  };

  // FAQ Structured Data
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is RTI and who can file it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "RTI (Right to Information) is a fundamental right under the RTI Act 2005 that allows any Indian citizen to request information from public authorities. You can file RTI applications to seek information about government activities, decisions, public expenditure, and services provided by Ladakh government departments."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to receive a response?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "As per the RTI Act, the concerned Public Information Officer (PIO) must provide information within 30 days from the date of receipt."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to visit any government office to file RTI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. The RTI filing process can be completed fully online with assistance from FileMyRTI. We handle all the paperwork, submission, and fee payment for you without requiring you to visit any government office."
        }
      },
      {
        "@type": "Question",
        "name": "Which Ladakh departments can I file RTI applications for?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can file RTI applications for all Ladakh Government departments including General Administration, Home, Finance, Revenue, School Education, Higher Education, Health & Medical Education, Public Works (R&B), Power Development, Jal Shakti, Agriculture, Forest & Environment, Industries & Commerce, Tourism, Housing & Urban Development, Rural Development & Panchayati Raj, Social Welfare, Labour & Employment, Transport, and many more."
        }
      },
      {
        "@type": "Question",
        "name": "What documents do I need to file an RTI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For filing an RTI in Ladakh, you primarily need to clearly describe the information you're seeking. No identity proof is mandatory for filing, but having Aadhaar or voter ID helps for communication purposes. For BPL fee exemption, you'll need your BPL card."
        }
      },
      {
        "@type": "Question",
        "name": "Can I file RTI anonymously?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer anonymous RTI filing services for Ladakh departments where your identity is protected throughout the process. Our team files the application on behalf of our organization, ensuring your privacy while exercising your right to information."
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`RTI, ${dataToUse.name}, Right to Information, File RTI Online, ${dataToUse.name} RTI, RTI Act 2005, ${dataToUse.name} government information, RTI filing ${dataToUse.name}, RTI application ${dataToUse.name}`} />
        <meta name="author" content="FileMyRTI" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="FileMyRTI" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbStructuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqStructuredData)}
        </script>
      </Helmet>
      <Suspense fallback={<div className="h-12 bg-white sticky top-0 z-[100]" />}>
        <Navbar />
      </Suspense>
      <div className="min-h-screen flex flex-col">
        <main id="main-content" className="flex-grow" role="main" aria-label="Main content" style={{ paddingTop: 0 }}>
          {/* 1. Hero section (headline, value proposition, primary CTA) */}
          <Suspense fallback={
            <div className="bg-primary-600 pt-12 pb-12" data-loading>
              <div className="container-responsive max-w-7xl mx-auto px-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  File RTI Online for Ladakh Government Departments
                </h1>
              </div>
            </div>
          }>
            <RajasthanHero stateName={dataToUse.name} />
          </Suspense>

          {/* 2. Trust signals (applications filed, experience, credibility) */}
          <Suspense fallback={<div className="min-h-[120px] bg-primary-600" />}>
            <RajasthanTrustStrip />
          </Suspense>

          {/* 3. Booking / consultation form */}
          <Suspense fallback={<div className="min-h-[600px]" />}>
            <RajasthanComprehensiveForm />
          </Suspense>

          {/* 4. Why FileMyRTI (platform benefits, not RTI law explanation) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanWhyFileRTISection />
          </Suspense>

          {/* 5. "Ready to Exercise Your RTI?" CTA section (button only) */}
          <Suspense fallback={<div className="min-h-[200px]" />}>
            <RajasthanFinalCTASection />
          </Suspense>

          {/* Service Cards Section */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanEnhancedServices />
          </Suspense>

          {/* 6. How RTI filing works (step-by-step process) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanEnhancedHowItWorks />
          </Suspense>

          {/* 7. Testimonials */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanEnhancedTestimonials />
          </Suspense>

          {/* 8. WhatsApp help section (informational support) */}
          <Suspense fallback={<div className="min-h-[200px]" />}>
            <RajasthanWhatsAppHelp />
          </Suspense>

          {/* 13. List of Ladakh government departments supported */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanDepartmentsCoveredSection />
          </Suspense>

          {/* 9. RTI Templates for Ladakh (letter templates/resources) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanEnhancedDepartments />
          </Suspense>

          {/* 10. FAQ section */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <RajasthanEnhancedFAQ />
          </Suspense>


        </main>
        <footer role="contentinfo">
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </footer>
        <LazyChatbot />
      </div>
    </>
  );
};

