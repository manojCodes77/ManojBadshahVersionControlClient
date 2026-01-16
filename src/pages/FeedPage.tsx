import { useState, useEffect } from 'react';
import {
  loadVersionHistory,
  getVersionPNG,
  restoreVersionToCanvas,
  saveAsNewVersion,
  deleteVersion,
  type DesignVersion
} from '../features/versionService';
import { GitBranch, Eye, RotateCcw, X, Save, Trash2 } from 'lucide-react';

const FeedPage = () => {
  const [versions, setVersions] = useState<DesignVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingPNG, setViewingPNG] = useState<string | null>(null);
  const [restoringVersion, setRestoringVersion] = useState<number | null>(null);
  const [deletingVersion, setDeletingVersion] = useState<number | null>(null);
  const [isSavingVersion, setIsSavingVersion] = useState(false);
  const [showVersionDialog, setShowVersionDialog] = useState(false);
  const [commitMessage, setCommitMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const versionHistory = await loadVersionHistory();
      setVersions(versionHistory);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewPNG = async (versionNumber: number) => {
    const pngUrl = await getVersionPNG(versionNumber);
    if (pngUrl) {
      setViewingPNG(pngUrl);
    } else {
      console.warn('No PNG preview available for this version');
    }
  };

  const handleRestoreVersion = async (versionNumber: number) => {
    setRestoringVersion(versionNumber);
    try {
      await restoreVersionToCanvas(versionNumber);
      alert(`Version ${versionNumber} restored successfully!`);
    } catch (error) {
      console.error('Failed to restore version:', error);
      alert('Failed to restore version. Please try again.');
    } finally {
      setRestoringVersion(null);
    }
  };

  const getNextVersionNumber = () => {
    if (versions.length === 0) return 1;
    const maxVersion = Math.max(...versions.map(v => v.versionNumber));
    return maxVersion + 1;
  };

  const handleSaveVersion = async () => {
    setIsSavingVersion(true);
    try {
      const result = await saveAsNewVersion(commitMessage || undefined);
      
      if (result.success) {
        console.log('Version saved successfully:', result.version);
        alert(`Version ${result.version?.versionNumber} saved successfully!`);
        setCommitMessage('');
        setShowVersionDialog(false);
        
        // Reload version history to show new version
        await loadData();
      } else {
        console.error('Failed to save version:', result.error);
        alert(`Failed to save version: ${result.error}`);
      }
    } catch (error) {
      console.error('Error saving version:', error);
      alert('Error saving version. Please try again.');
    } finally {
      setIsSavingVersion(false);
    }
  };

  const handleDeleteVersion = async (versionNumber: number) => {
    if (!confirm(`Are you sure you want to delete Version ${versionNumber}? This will also delete the PNG from S3 and cannot be undone.`)) {
      return;
    }

    setDeletingVersion(versionNumber);
    try {
      const success = await deleteVersion(versionNumber);
      
      if (success) {
        console.log(`Version ${versionNumber} deleted successfully`);
        alert(`Version ${versionNumber} deleted successfully!`);
        
        // Reload version history to reflect changes
        await loadData();
      } else {
        console.error('Failed to delete version');
        alert('Failed to delete version. Please try again.');
      }
    } catch (error) {
      console.error('Error deleting version:', error);
      alert('Error deleting version. Please try again.');
    } finally {
      setDeletingVersion(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Version History Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GitBranch size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Version History</h2>
              <p className="text-sm text-gray-600">{versions.length} version{versions.length !== 1 ? 's' : ''} saved</p>
            </div>
          </div>
          <button
            onClick={() => setShowVersionDialog(true)}
            disabled={isSavingVersion}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md active:scale-95"
          >
            <Save size={18} />
            Save as V{getNextVersionNumber()}
          </button>
        </div>

        {versions.length > 0 ? (
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {versions.map((version) => (
              <div
                key={version.id}
                className="bg-white rounded-lg p-4 border-2 border-gray-200 hover:border-blue-400 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* PNG Preview Thumbnail */}
                  <div className="flex-shrink-0">
                    {version.previewUrl ? (
                      <div className="relative group">
                        <img
                          src={version.previewUrl}
                          alt={`Version ${version.versionNumber} preview`}
                          className="w-20 h-20 object-cover rounded-lg border-2 border-gray-300 cursor-pointer hover:border-blue-500 transition-all"
                          onClick={() => handleViewPNG(version.versionNumber)}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center rounded-lg transition-all cursor-pointer">
                          <Eye size={24} className="text-white opacity-0 group-hover:opacity-100 transition-all" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-gray-200 rounded-lg border-2 border-gray-300 flex items-center justify-center">
                        <span className="text-gray-400 text-xs">No preview</span>
                      </div>
                    )}
                  </div>

                  {/* Version Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Version {version.versionNumber}</h3>
                        <p className="text-sm text-gray-600">{formatDate(version.createdAt)}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-800 mb-2">
                      {version.commitMessage || 'No commit message'}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">
                        by {version.createdBy}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleRestoreVersion(version.versionNumber)}
                      disabled={restoringVersion === version.versionNumber}
                      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
                        restoringVersion === version.versionNumber
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md active:scale-95'
                      }`}
                    >
                      <RotateCcw size={16} className={restoringVersion === version.versionNumber ? 'animate-spin' : ''} />
                      {restoringVersion === version.versionNumber ? 'Loading...' : 'Restore'}
                    </button>
                    <button
                      onClick={() => handleDeleteVersion(version.versionNumber)}
                      disabled={deletingVersion === version.versionNumber || versions.length === 1}
                      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
                        deletingVersion === version.versionNumber || versions.length === 1
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-red-600 text-white hover:bg-red-700 hover:shadow-md active:scale-95'
                      }`}
                      title={versions.length === 1 ? 'Cannot delete the last version' : 'Delete this version and its PNG from S3'}
                    >
                      <Trash2 size={16} className={deletingVersion === version.versionNumber ? 'animate-spin' : ''} />
                      {deletingVersion === version.versionNumber ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-12 text-center border-2 border-dashed border-gray-300">
            <GitBranch size={48} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600 font-medium mb-1">No versions saved yet</p>
            <p className="text-sm text-gray-500">Click "Save as V1" to save your first version</p>
          </div>
        )}
      </div>

      {/* PNG Viewer Modal */}
      {viewingPNG && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={() => setViewingPNG(null)}>
          <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setViewingPNG(null)}
              className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-all shadow-lg z-10"
            >
              <X size={24} />
            </button>
            <img
              src={viewingPNG}
              alt="Version preview"
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}

      {/* Save Version Dialog */}
      {showVersionDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowVersionDialog(false)}>
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Save as Version {getNextVersionNumber()}</h3>
            <p className="text-sm text-gray-600 mb-4">
              Add an optional commit message to describe this version
            </p>
            <input
              type="text"
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="e.g., Updated colors and layout"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-3">
              <button
                onClick={handleSaveVersion}
                disabled={isSavingVersion}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSavingVersion ? 'Saving...' : 'Save Version'}
              </button>
              <button
                onClick={() => setShowVersionDialog(false)}
                disabled={isSavingVersion}
                className="px-4 py-2 border border-gray-300 rounded-lg font-semibold hover:bg-gray-100 transition-all disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedPage;
