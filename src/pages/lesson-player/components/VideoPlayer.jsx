import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoPlayer = ({ 
  videoUrl, 
  onProgress, 
  onComplete, 
  savedPosition = 0,
  lessonTitle = "Introduction to Mindfulness"
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [quality, setQuality] = useState('720p');
  const [isLoading, setIsLoading] = useState(true);

  const playbackSpeeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const qualityOptions = ['360p', '480p', '720p', '1080p'];

  useEffect(() => {
    const video = videoRef?.current;
    if (video && savedPosition > 0) {
      video.currentTime = savedPosition;
    }
  }, [savedPosition]);

  const togglePlay = () => {
    const video = videoRef?.current;
    if (video) {
      if (isPlaying) {
        video?.pause();
      } else {
        video?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef?.current;
    if (video) {
      setCurrentTime(video?.currentTime);
      const progress = (video?.currentTime / video?.duration) * 100;
      onProgress(video?.currentTime, progress);
      
      // Check for completion (90% watched)
      if (progress >= 90) {
        onComplete();
      }
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef?.current;
    if (video) {
      setDuration(video?.duration);
      setIsLoading(false);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef?.current;
    const rect = e?.currentTarget?.getBoundingClientRect();
    const pos = (e?.clientX - rect?.left) / rect?.width;
    const newTime = pos * duration;
    
    if (video) {
      video.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e?.target?.value);
    setVolume(newVolume);
    if (videoRef?.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const video = videoRef?.current;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const changePlaybackRate = (rate) => {
    const video = videoRef?.current;
    if (video) {
      video.playbackRate = rate;
      setPlaybackRate(rate);
    }
  };

  const toggleFullscreen = () => {
    const video = videoRef?.current;
    if (video) {
      if (!isFullscreen) {
        if (video?.requestFullscreen) {
          video?.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const skipTime = (seconds) => {
    const video = videoRef?.current;
    if (video) {
      video.currentTime = Math.max(0, Math.min(video?.currentTime + seconds, duration));
    }
  };

  return (
    <div className="relative bg-black rounded-lg overflow-hidden shadow-wellness-lg">
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        src={videoUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onMouseMove={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
        poster="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop"
      />
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-white font-body">Loading video...</p>
          </div>
        </div>
      )}
      {/* Video Controls */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress Bar */}
        <div className="mb-4">
          <div 
            className="w-full h-2 bg-white/20 rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div 
              className="h-full bg-primary rounded-full transition-all duration-150"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="text-white hover:text-primary transition-colors p-2"
            >
              <Icon name={isPlaying ? 'Pause' : 'Play'} size={24} />
            </button>

            {/* Skip Buttons */}
            <button
              onClick={() => skipTime(-10)}
              className="text-white hover:text-primary transition-colors p-1"
            >
              <Icon name="RotateCcw" size={20} />
            </button>
            <button
              onClick={() => skipTime(10)}
              className="text-white hover:text-primary transition-colors p-1"
            >
              <Icon name="RotateCw" size={20} />
            </button>

            {/* Volume Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMute}
                className="text-white hover:text-primary transition-colors"
              >
                <Icon name={isMuted ? 'VolumeX' : 'Volume2'} size={20} />
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-white/20 rounded-lg appearance-none slider"
              />
            </div>

            {/* Time Display */}
            <div className="text-white font-mono text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Playback Speed */}
            <div className="relative group">
              <button className="text-white hover:text-primary transition-colors text-sm font-mono">
                {playbackRate}x
              </button>
              <div className="absolute bottom-full right-0 mb-2 bg-black/90 rounded-md p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {playbackSpeeds?.map(speed => (
                  <button
                    key={speed}
                    onClick={() => changePlaybackRate(speed)}
                    className={`block w-full text-left px-3 py-1 text-sm rounded ${
                      playbackRate === speed ? 'text-primary' : 'text-white hover:text-primary'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Selector */}
            <div className="relative group">
              <button className="text-white hover:text-primary transition-colors text-sm">
                <Icon name="Settings" size={20} />
              </button>
              <div className="absolute bottom-full right-0 mb-2 bg-black/90 rounded-md p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {qualityOptions?.map(q => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={`block w-full text-left px-3 py-1 text-sm rounded ${
                      quality === q ? 'text-primary' : 'text-white hover:text-primary'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-primary transition-colors"
            >
              <Icon name={isFullscreen ? 'Minimize' : 'Maximize'} size={20} />
            </button>
          </div>
        </div>
      </div>
      {/* Center Play Button Overlay */}
      {!isPlaying && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="w-20 h-20 bg-primary/80 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <Icon name="Play" size={32} className="text-white ml-1" />
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;