import { Inbox, FileText } from 'lucide-react';

/**
 * Simplified Inbox Page
 * This is a placeholder for the version control demo.
 * In the original workflow, this page displayed client messages/briefs.
 * For version control focus, this is now hardcoded.
 */
const InboxPage = () => {
  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-lg">
            <Inbox size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Inbox</h1>
            <p className="text-sm opacity-90">Client Messages & Briefs</p>
          </div>
        </div>
      </div>

      {/* Hardcoded Example Briefs */}
      <div className="space-y-4">
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <FileText size={24} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">Social Media Campaign Design</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">Active</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Need a fresh Instagram post design for our new product launch. 
                Looking for modern, clean aesthetics with our brand colors.
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>From: +1 555-0123</span>
                <span>2 hours ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
              <FileText size={24} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">Event Poster Design</h3>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">Pending</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Create a vibrant poster for our annual tech conference. 
                Should include event details, date, and QR code for registration.
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>From: +1 555-0456</span>
                <span>5 hours ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
              <FileText size={24} className="text-green-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">Product Brochure Layout</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">Completed</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Design a 3-page brochure showcasing our product line. 
                Professional look with product images and feature highlights.
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>From: +1 555-0789</span>
                <span>1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 rounded-xl border-2 border-blue-200 p-6">
        <h3 className="font-bold text-blue-900 mb-2">💡 Version Control Demo</h3>
        <p className="text-sm text-blue-800">
          This Inbox page is hardcoded for demonstration purposes. 
          In a production environment, this would display real client messages from WhatsApp/other channels.
          Head to the <strong>Generate</strong> tab to create designs, 
          and the <strong>Feed</strong> tab to manage version history.
        </p>
      </div>
    </div>
  );
};

export default InboxPage;
