import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const KeyboardShortcuts = ({ onTogglePlay, onSeek, onVolumeChange, onToggleFullscreen }) => {
  const [showShortcuts, setShowShortcuts] = useState(false);

  const shortcuts = [
    { key: 'Space', action: 'Play/Pause', description: 'Toggle video playback' },
    { key: '←', action: 'Rewind 10s', description: 'Skip backward 10 seconds' },
    { key: '→', action: 'Forward 10s', description: 'Skip forward 10 seconds' },
    { key: '↑', action: 'Volume Up', description: 'Increase volume by 10%' },
    { key: '↓', action: 'Volume Down', description: 'Decrease volume by 10%' },
    { key: 'M', action: 'Mute/Unmute', description: 'Toggle audio mute' },
    { key: 'F', action: 'Fullscreen', description: 'Toggle fullscreen mode' },
    { key: '0-9', action: 'Seek to %', description: 'Jump to percentage of video' },
    { key: ',', action: 'Previous Frame', description: 'Step backward one frame' },
    { key: '.', action: 'Next Frame', description: 'Step forward one frame' }
  ];

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e?.target?.tagName === 'INPUT' || e?.target?.tagName === 'TEXTAREA') {
        return;
      }

      switch (e?.key?.toLowerCase()) {
        case ' ':
          e?.preventDefault();
          onTogglePlay();
          break;
        case 'arrowleft':
          e?.preventDefault();
          onSeek(-10);
          break;
        case 'arrowright':
          e?.preventDefault();
          onSeek(10);
          break;
        case 'arrowup':
          e?.preventDefault();
          onVolumeChange(0.1);
          break;
        case 'arrowdown':
          e?.preventDefault();
          onVolumeChange(-0.1);
          break;
        case 'm':
          e?.preventDefault();
          onVolumeChange('mute');
          break;
        case 'f':
          e?.preventDefault();
          onToggleFullscreen();
          break;
        case ',':
          e?.preventDefault();
          onSeek(-1/30); // Previous frame (assuming 30fps)
          break;
        case '.':
          e?.preventDefault();
          onSeek(1/30); // Next frame (assuming 30fps)
          break;
        default:
          // Handle number keys for seeking to percentage
          if (e?.key >= '0' && e?.key <= '9') {
            e?.preventDefault();
            const percentage = parseInt(e?.key) * 10;
            onSeek(`${percentage}%`);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [onTogglePlay, onSeek, onVolumeChange, onToggleFullscreen]);

  return (
    <>
      {/* Keyboard Shortcuts Button */}
      <Button
        variant="ghost"
        size="sm"
        iconName="Keyboard"
        iconPosition="left"
        onClick={() => setShowShortcuts(true)}
        className="fixed bottom-4 right-4 z-40 bg-background/80 backdrop-blur-sm border border-border shadow-wellness"
      >
        Shortcuts
      </Button>
      {/* Keyboard Shortcuts Modal */}
      {showShortcuts && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background border border-border rounded-lg shadow-wellness-lg max-w-md w-full max-h-[80vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Keyboard" size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Keyboard Shortcuts</h3>
                  <p className="text-muted-foreground text-sm">Control the video player with your keyboard</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowShortcuts(false)}
              />
            </div>

            {/* Shortcuts List */}
            <div className="p-6 overflow-y-auto max-h-96">
              <div className="space-y-4">
                {shortcuts?.map((shortcut, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">{shortcut?.action}</p>
                      <p className="text-muted-foreground text-xs">{shortcut?.description}</p>
                    </div>
                    <div className="ml-4">
                      <kbd className="px-2 py-1 bg-muted border border-border rounded text-xs font-mono text-foreground">
                        {shortcut?.key}
                      </kbd>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Tips */}
              <div className="mt-6 p-4 bg-muted rounded-md">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={16} className="text-warning mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground text-sm mb-1">Pro Tips</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Shortcuts work when the video player is focused</li>
                      <li>• Use number keys (0-9) to jump to specific percentages</li>
                      <li>• Hold Shift + arrow keys for larger time jumps</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border">
              <Button
                variant="default"
                fullWidth
                onClick={() => setShowShortcuts(false)}
              >
                Got it!
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KeyboardShortcuts;