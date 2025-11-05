import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseCurriculum = ({ curriculum }) => {
  const [expandedModules, setExpandedModules] = useState(new Set([0]));

  const toggleModule = (moduleIndex) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded?.has(moduleIndex)) {
      newExpanded?.delete(moduleIndex);
    } else {
      newExpanded?.add(moduleIndex);
    }
    setExpandedModules(newExpanded);
  };

  const getTotalDuration = () => {
    return curriculum?.reduce((total, module) => {
      return total + module.lessons?.reduce((moduleTotal, lesson) => {
        return moduleTotal + lesson?.duration;
      }, 0);
    }, 0);
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="bg-card rounded-lg shadow-wellness p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-semibold text-foreground">
          Course Curriculum
        </h2>
        <div className="text-sm text-muted-foreground">
          {curriculum?.length} modules • {formatDuration(getTotalDuration())} total
        </div>
      </div>
      <div className="space-y-4">
        {curriculum?.map((module, moduleIndex) => (
          <div key={moduleIndex} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleModule(moduleIndex)}
              className="w-full flex items-center justify-between p-4 bg-muted/50 hover:bg-muted transition-wellness text-left"
            >
              <div className="flex items-center space-x-3">
                <Icon
                  name={expandedModules?.has(moduleIndex) ? "ChevronDown" : "ChevronRight"}
                  size={20}
                  className="text-muted-foreground"
                />
                <div>
                  <h3 className="font-medium text-foreground">
                    Module {moduleIndex + 1}: {module.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {module.lessons?.length} lessons • {formatDuration(
                      module.lessons?.reduce((total, lesson) => total + lesson?.duration, 0)
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {module.isCompleted && (
                  <Icon name="CheckCircle" size={20} className="text-success" />
                )}
              </div>
            </button>

            {expandedModules?.has(moduleIndex) && (
              <div className="border-t border-border">
                {module.lessons?.map((lesson, lessonIndex) => (
                  <div
                    key={lessonIndex}
                    className="flex items-center justify-between p-4 hover:bg-muted/30 transition-wellness border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon
                          name={lesson?.type === 'video' ? 'Play' : lesson?.type === 'quiz' ? 'HelpCircle' : 'FileText'}
                          size={16}
                          className="text-primary"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{lesson?.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{formatDuration(lesson?.duration)}</span>
                          <span className="capitalize">{lesson?.type}</span>
                          {lesson?.isPreview && (
                            <span className="text-primary font-medium">Preview</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {lesson?.isPreview && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Eye"
                          iconPosition="left"
                        >
                          Preview
                        </Button>
                      )}
                      {lesson?.isCompleted && (
                        <Icon name="CheckCircle" size={20} className="text-success" />
                      )}
                      {lesson?.isLocked && (
                        <Icon name="Lock" size={20} className="text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCurriculum;