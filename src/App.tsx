import React, { useState, useEffect } from 'react';
import { ChevronLeft, Calendar, Heart, Zap, Thermometer, Snowflake, Activity, StretchVertical as Stretch } from 'lucide-react';

interface Decision {
  id: string;
  label: string;
  step: number;
}

interface ServiceOption {
  id: string;
  label: string;
  description: string;
  timeEstimate?: string;
  areas?: string;
  purpose?: string;
  tooltip?: string;
}

const affirmativeMessages = {
  newClient: ["Great, let's get you taken care of."],
  painTherapeutic: ["Excellent, let's make that happen."],
  trainingSports: ["Excellent, let's make that happen."],
  flexpointCategory: ["Good choice, we've got you covered."],
  feelSystemSync: ["Time to recalibrate your recovery."],
  consultCategory: ["Perfect. Let's jump right in and get the answers that you need."],
  therapeuticUpper: ["Upper body it is. Let's get that taken care of."],
  therapeuticLower: ["Lower body work is locked in."],
  therapeuticFull: ["Perfect. Full session incoming."],
  sportsUpper: ["Upper body work. Check."],
  sportsLower: ["Rebuilding from the ground up. Lower body work coming your way."],
  sportsFull: ["Full body sports recovery. Let's go."],
  flexpointStretch: ["Perfect, you'll be in good hands."],
  flexpointLoft: ["That sounds like a wonderful choice."],
  consultConfirm: ["Perfect. Let's jump right in and get the answers that you need."],
  systemSyncConfirm: null, // Handled via video
  goBack: ["No problem, let's go back and explore other options."]
};

const getRandomAffirmation = (key: keyof typeof affirmativeMessages) => {
  const messages = affirmativeMessages[key];
  if (!messages) return null;
  return messages[Math.floor(Math.random() * messages.length)];
};

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [showAffirmation, setShowAffirmation] = useState(false);
  const [affirmationText, setAffirmationText] = useState('');
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);
  const [showSystemSyncVideo, setShowSystemSyncVideo] = useState(false);

  const serviceOptions = {
    therapeutic: [
      {
        id: 'therapeutic-upper',
        label: 'Upper Body',
        description: 'Focused relief for neck, shoulders, and upper back tension',
        timeEstimate: '60 minutes',
        areas: 'Neck, shoulders, upper back, arms',
        purpose: 'Pain relief and tension release'
      },
      {
        id: 'therapeutic-lower',
        label: 'Lower Body',
        description: 'Targeted work for hips, glutes, legs, and feet',
        timeEstimate: '60 minutes',
        areas: 'Hips, glutes, legs, feet',
        purpose: 'Recovery and pain management'
      },
      {
        id: 'therapeutic-full',
        label: 'Full Body',
        description: 'Comprehensive therapeutic massage addressing all areas',
        timeEstimate: '120 minutes',
        areas: 'Full body assessment and treatment',
        purpose: 'Complete recovery and wellness'
      }
    ],
    sports: [
      {
        id: 'sports-upper',
        label: 'Upper Body',
        description: 'Performance-focused work for athletes and active individuals',
        timeEstimate: '60 minutes',
        areas: 'Shoulders, arms, upper back, chest',
        purpose: 'Performance enhancement and recovery'
      },
      {
        id: 'sports-lower',
        label: 'Lower Body',
        description: 'Targeted sports therapy for legs and core',
        timeEstimate: '60 minutes',
        areas: 'Hips, glutes, quads, hamstrings, calves',
        purpose: 'Athletic performance and injury prevention'
      },
      {
        id: 'sports-full',
        label: 'Full Body',
        description: 'Complete sports massage for peak performance',
        timeEstimate: '120 minutes',
        areas: 'Full body sports therapy',
        purpose: 'Maximum performance optimization'
      }
    ],
    flexpoint: [
      {
        id: 'assisted-stretch',
        label: 'Assisted Stretching',
        description: 'One-on-one guided stretching with certified specialists',
        tooltip: 'Time is handled during booking. Customized to your mobility needs for flexibility and range of motion improvement.'
      },
      {
        id: 'recovery-loft',
        label: 'Recovery Loft Access',
        description: 'Self-guided access to recovery tools and equipment',
        tooltip: 'Full facility access for up to 60 minutes. Includes infrared sauna, cold plunge, NormaTec compression, vibration platform, and recovery tools.'
      }
    ],
    consultation: [
      {
        id: 'consultation',
        label: 'Consultation',
        description: 'Expert analysis and recovery planning',
        tooltip: 'One-on-one consult for movement analysis, recovery planning, injury strategy, or performance design. No hands-on work. Virtual or in-person.'
      }
    ]
  };

  const handleSelection = (option: string, stepNumber: number, label: string, affirmationKey?: keyof typeof affirmativeMessages) => {
    const newDecision: Decision = {
      id: option,
      label,
      step: stepNumber
    };

    setDecisions(prev => [...prev, newDecision]);

    if (affirmationKey) {
      const message = getRandomAffirmation(affirmationKey);
      if (message) {
        setAffirmationText(message);
        setShowAffirmation(true);
        
        setTimeout(() => {
          setShowAffirmation(false);
          setCurrentStep(stepNumber + 1);
        }, 2500);
        return;
      }
    }

    setCurrentStep(stepNumber + 1);
  };

  const selectFinalService = (serviceId: string, affirmationKey?: keyof typeof affirmativeMessages) => {
    if (serviceId === 'systemsync') {
      setShowSystemSyncVideo(true);
      return;
    }

    if (affirmationKey) {
      const message = getRandomAffirmation(affirmationKey);
      if (message) {
        setAffirmationText(message);
        setShowAffirmation(true);
        
        setTimeout(() => {
          setShowAffirmation(false);
          setSelectedService(serviceId);
        }, 2500);
        return;
      }
    }

    setSelectedService(serviceId);
  };

  const goBack = () => {
    if (decisions.length === 0) return;
    
    const message = getRandomAffirmation('goBack');
    if (message) {
      setAffirmationText(message);
      setShowAffirmation(true);
      
      setTimeout(() => {
        setShowAffirmation(false);
        const newDecisions = [...decisions];
        newDecisions.pop();
        setDecisions(newDecisions);
        setCurrentStep(currentStep - 1);
      }, 2500);
    }
  };

  const goToStart = () => {
    setDecisions([]);
    setCurrentStep(1);
    setSelectedService(null);
    setShowAffirmation(false);
    setShowSystemSyncVideo(false);
  };

  const renderTooltip = (option: ServiceOption) => (
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 bg-slate-800 text-white p-4 rounded-lg shadow-xl border border-slate-600 z-50 w-80 opacity-0 group-hover:opacity-100 transition-all duration-300">
      {option.tooltip ? (
        <div className="text-sm">{option.tooltip}</div>
      ) : (
        <>
          <div className="text-sm font-semibold mb-2 text-amber-400">{option.timeEstimate}</div>
          <div className="text-sm mb-1"><span className="text-slate-300">Areas:</span> {option.areas}</div>
          <div className="text-sm"><span className="text-slate-300">Purpose:</span> {option.purpose}</div>
        </>
      )}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
    </div>
  );

  // SystemSync Video Screen
  if (showSystemSyncVideo) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center max-w-4xl mx-auto p-8">
          <div className="mb-8">
            <h1 className="text-5xl font-light mb-6">SystemSync Experience</h1>
            <p className="text-2xl text-slate-300 mb-8">Full body recalibration starting now</p>
            
            {/* Placeholder for video - replace with actual video embed */}
            <div className="bg-slate-800 rounded-lg p-16 mb-8 border border-slate-600">
              <p className="text-xl text-slate-400 mb-4">SystemSync_Intro_V1.mp4</p>
              <p className="text-sm text-slate-500">(Video will be embedded here)</p>
            </div>
            
            <h2 className="text-3xl font-light mb-6">You're ready to book your SystemSync session.</h2>
          </div>
          
          <div className="flex flex-col items-center space-y-4">
            <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 transform hover:scale-105">
              <Calendar className="w-5 h-5 inline-block mr-2" />
              Book Now
            </button>
            
            <button 
              onClick={goToStart}
              className="text-slate-400 hover:text-white transition-colors duration-300 text-lg"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedService) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="text-center max-w-2xl mx-auto p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-light mb-6">You're ready to book your service.</h1>
          </div>
          
          <div className="flex flex-col items-center space-y-4">
            <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 transform hover:scale-105">
              <Calendar className="w-5 h-5 inline-block mr-2" />
              Book Now
            </button>
            
            <button 
              onClick={goToStart}
              className="text-slate-400 hover:text-white transition-colors duration-300 text-lg"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden font-inter">
      {/* Decision Stack - Animated */}
      {decisions.length > 0 && (
        <div className="absolute top-8 left-8 z-20">
          <div className="flex flex-col space-y-3">
            {decisions.map((decision, index) => (
              <div 
                key={decision.id}
                className="bg-slate-800 border border-slate-600 px-6 py-3 rounded-lg transform transition-all duration-700 animate-slideUp"
                style={{ 
                  transform: `translateY(${index * -5}px) translateX(${index * 5}px)`,
                  zIndex: 10 - index,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <span className="text-sm text-slate-300">Step {decision.step}:</span>
                <span className="ml-2 text-amber-400 font-medium text-base">{decision.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back Button */}
      {currentStep > 1 && (
        <button
          onClick={goBack}
          className="absolute top-8 right-8 z-20 bg-slate-800 hover:bg-slate-700 border border-slate-600 p-3 rounded-full transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Floating Affirmation */}
      {showAffirmation && (
        <div className="fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 bg-slate-800 border border-amber-500 px-8 py-4 rounded-lg shadow-2xl">
          <p className="text-xl font-light text-amber-400">{affirmationText}</p>
        </div>
      )}

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen p-8">
        <div className="max-w-6xl w-full text-center">
          
          {/* Step 1: New Client Check */}
          {currentStep === 1 && (
            <div className="transform transition-all duration-700 translate-y-0 opacity-100">
              <h1 className="text-6xl font-light mb-6 tracking-wide">Welcome</h1>
              <p className="text-2xl text-slate-300 mb-16">Let's find the perfect service for you</p>
              <p className="text-3xl mb-12 text-slate-200">Are you a new client?</p>
              
              <div className="flex flex-col items-center space-y-8">
                <div className="flex flex-col space-y-6">
                  <button
                    onClick={() => selectFinalService('new-client-60', 'newClient')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20 min-w-96"
                  >
                    <div className="text-2xl font-medium mb-3 text-amber-400">New Client – 60 Minute</div>
                    <div className="text-base text-slate-300">Includes 60-minute massage + 30-minute consultation = 90 minutes total</div>
                  </button>
                  
                  <button
                    onClick={() => selectFinalService('new-client-120', 'newClient')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20 min-w-96"
                  >
                    <div className="text-2xl font-medium mb-3 text-amber-400">New Client – 120 Minute</div>
                    <div className="text-base text-slate-300">Includes 120-minute massage + 30-minute consultation = 150 minutes total</div>
                  </button>
                </div>
                
                <button
                  onClick={() => handleSelection('returning', 1, 'Returning Client')}
                  className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20 min-w-96"
                >
                  <div className="text-2xl font-medium mb-3">No, I'm a returning client</div>
                  <div className="text-base text-slate-400 group-hover:text-slate-300">Continue to service selection</div>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Service Type Selection */}
          {currentStep === 2 && (
            <div className="transform transition-all duration-700 translate-y-0 opacity-100">
              <h2 className="text-5xl font-light mb-6">What brings you in today?</h2>
              <p className="text-2xl text-slate-300 mb-16">Choose the option that best describes your needs</p>
              
              <div className="space-y-8">
                {/* Top row - 3 boxes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  <button
                    onClick={() => handleSelection('sports', 2, 'Sports Recovery', 'trainingSports')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                  >
                    <div className="text-xl font-medium mb-3 text-amber-400">Sports Recovery or Performance Work</div>
                  </button>
                  
                  <button
                    onClick={() => handleSelection('therapeutic', 2, 'Pain & Tension Relief', 'painTherapeutic')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                  >
                    <div className="text-xl font-medium mb-3 text-amber-400">Pain, Tension, or Injury Recovery</div>
                  </button>
                  
                  <button
                    onClick={() => handleSelection('consultation', 2, 'Expert Consultation', 'consultCategory')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20 relative"
                  >
                    <div className="text-xl font-medium mb-3 text-amber-400">Want Expert Insight, Not Body Work</div>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 bg-slate-800 text-white p-3 rounded-lg shadow-xl border border-slate-600 z-50 w-80 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="text-sm">One-on-one consult for movement analysis, recovery planning, injury strategy, or performance design. No hands-on work. Virtual or in-person.</div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                    </div>
                  </button>
                </div>
                
                {/* Second row - FlexPoint centered */}
                <div className="flex justify-center mb-8">
                  <button
                    onClick={() => handleSelection('flexpoint', 2, 'FlexPoint Services', 'flexpointCategory')}
                    className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20 w-96"
                  >
                    <div className="text-xl font-medium mb-3 text-amber-400">Stretching or Recovery Tools</div>
                  </button>
                </div>
                
                {/* Third row - SystemSync full width */}
                <div className="flex justify-center">
                  <button
                    onClick={() => selectFinalService('systemsync')}
                    className="group bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 border-2 border-slate-600 hover:border-amber-500 p-12 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/30 w-full max-w-2xl"
                  >
                    <div className="text-3xl font-medium mb-4 text-amber-400">Improve Body and Brain</div>
                    <div className="text-lg text-slate-300">Complete system recalibration</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Specific Service Selection */}
          {currentStep === 3 && (
            <div className="transform transition-all duration-700 translate-y-0 opacity-100">
              <h2 className="text-5xl font-light mb-6">Choose Your Focus Area</h2>
              <p className="text-2xl text-slate-300 mb-16">Select the option that matches your needs</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {decisions[decisions.length - 1]?.id === 'therapeutic' && serviceOptions.therapeutic.map((option) => (
                  <div key={option.id} className="relative group">
                    <button
                      onClick={() => {
                        const affirmationKey = option.id === 'therapeutic-upper' ? 'therapeuticUpper' :
                                            option.id === 'therapeutic-lower' ? 'therapeuticLower' :
                                            'therapeuticFull';
                        selectFinalService(option.id, affirmationKey as keyof typeof affirmativeMessages);
                      }}
                      onMouseEnter={() => setHoveredOption(option.id)}
                      onMouseLeave={() => setHoveredOption(null)}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                    >
                      <div className="text-xl font-medium mb-3 text-amber-400">{option.label}</div>
                      <div className="text-base text-slate-300">{option.description}</div>
                    </button>
                    {hoveredOption === option.id && renderTooltip(option)}
                  </div>
                ))}
                
                {decisions[decisions.length - 1]?.id === 'sports' && serviceOptions.sports.map((option) => (
                  <div key={option.id} className="relative group">
                    <button
                      onClick={() => {
                        const affirmationKey = option.id === 'sports-upper' ? 'sportsUpper' :
                                            option.id === 'sports-lower' ? 'sportsLower' :
                                            'sportsFull';
                        selectFinalService(option.id, affirmationKey as keyof typeof affirmativeMessages);
                      }}
                      onMouseEnter={() => setHoveredOption(option.id)}
                      onMouseLeave={() => setHoveredOption(null)}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                    >
                      <div className="text-xl font-medium mb-3 text-amber-400">{option.label}</div>
                      <div className="text-base text-slate-300">{option.description}</div>
                    </button>
                    {hoveredOption === option.id && renderTooltip(option)}
                  </div>
                ))}
                
                {decisions[decisions.length - 1]?.id === 'flexpoint' && serviceOptions.flexpoint.map((option) => (
                  <div key={option.id} className="relative group">
                    <button
                      onClick={() => {
                        const affirmationKey = option.id === 'assisted-stretch' ? 'flexpointStretch' : 'flexpointLoft';
                        selectFinalService(option.id, affirmationKey as keyof typeof affirmativeMessages);
                      }}
                      onMouseEnter={() => setHoveredOption(option.id)}
                      onMouseLeave={() => setHoveredOption(null)}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                    >
                      <div className="text-xl font-medium mb-3 text-amber-400">{option.label}</div>
                      <div className="text-base text-slate-300">{option.description}</div>
                    </button>
                    {hoveredOption === option.id && renderTooltip(option)}
                  </div>
                ))}
                
                {decisions[decisions.length - 1]?.id === 'consultation' && serviceOptions.consultation.map((option) => (
                  <div key={option.id} className="relative group">
                    <button
                      onClick={() => selectFinalService(option.id, 'consultConfirm')}
                      onMouseEnter={() => setHoveredOption(option.id)}
                      onMouseLeave={() => setHoveredOption(null)}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-amber-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20"
                    >
                      <div className="text-xl font-medium mb-3 text-amber-400">{option.label}</div>
                      <div className="text-base text-slate-300">{option.description}</div>
                    </button>
                    {hoveredOption === option.id && renderTooltip(option)}
                  </div>
                ))}
                
                <button
                  onClick={goBack}
                  className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-red-500 p-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="text-xl font-medium mb-3 text-red-400">This isn't what I'm looking for</div>
                  <div className="text-base text-slate-400">Go back to previous step</div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;