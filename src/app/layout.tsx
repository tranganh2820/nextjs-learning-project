'use client';

import React from 'react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Next.js Learning Project</title>
        {/* ISSUE: No favicon link */}
        {/* ISSUE: No Open Graph meta tags for social sharing */}
        {/* ISSUE: No CSP (Content Security Policy) headers */}
      </head>
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-white shadow">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold">Next.js Learning</h1>
          </nav>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="bg-gray-100 mt-12 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm text-gray-600">
              © 2026 Next.js Learning Project
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
