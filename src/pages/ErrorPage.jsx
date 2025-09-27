import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mountain, Compass, Home, Navigation } from 'lucide-react';

const ErrorPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-green-50/20 dark:from-background dark:via-blue-950/10 dark:to-green-950/10 flex items-center justify-center p-4">
            <div className="max-w-4xl mx-auto text-center">
                {/* Animated Elements */}
                <div className="relative mb-8">
                    {/* Floating Mountains */}
                    <div className="relative h-64 mb-8">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative">
                                {/* Main Mountain */}
                                <Mountain className="h-32 w-32 text-muted-foreground/30 animate-float-slow" />
                                
                                {/* Floating Compass */}
                                <Compass className="h-16 w-16 text-primary absolute -top-4 -right-4 animate-spin-slow" />
                                
                                {/* Small Mountains */}
                                <Mountain className="h-20 w-20 text-muted-foreground/20 absolute -bottom-8 -left-8 animate-float-medium" />
                                <Mountain className="h-16 w-16 text-muted-foreground/20 absolute -bottom-6 -right-6 animate-float-fast" />
                            </div>
                        </div>
                        
                        {/* Animated Hiker SVG */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                            <svg 
                                width="80" 
                                height="80" 
                                viewBox="0 0 100 100" 
                                className="animate-bounce-slow"
                            >
                                <g transform="translate(50, 80)">
                                    {/* Hiker Body */}
                                    <circle cx="0" cy="-30" r="8" fill="oklch(0.7357 0.1641 34.7091)" />
                                    {/* Hiker Body */}
                                    <path d="M -5 -22 L 5 -22 L 5 10 L -5 10 Z" fill="oklch(0.8278 0.1131 57.9984)" />
                                    {/* Hiker Legs */}
                                    <path d="M -5 10 L -8 20 L -2 20 Z" fill="oklch(0.5587 0.1294 32.7364)" />
                                    <path d="M 5 10 L 8 20 L 2 20 Z" fill="oklch(0.5587 0.1294 32.7364)" />
                                    {/* Hiker Backpack */}
                                    <rect x="-12" y="-18" width="6" height="12" rx="2" fill="oklch(0.3353 0.0132 2.7676)" />
                                </g>
                            </svg>
                        </div>
                    </div>

                    {/* 404 Text with Animation */}
                    <div className="relative mb-4">
                        <h1 className="text-9xl font-bold text-foreground relative">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-pulse">
                                4
                            </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary animate-pulse delay-100">
                                0
                            </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-pulse delay-200">
                                4
                            </span>
                        </h1>
                        
                        {/* Floating elements around 404 */}
                        <div className="absolute top-4 left-1/4">
                            <div className="w-4 h-4 bg-primary rounded-full animate-bounce"></div>
                        </div>
                        <div className="absolute top-8 right-1/4">
                            <div className="w-3 h-3 bg-accent rounded-full animate-bounce delay-300"></div>
                        </div>
                    </div>
                </div>

                {/* Message Card */}
                <Card className="bg-card/50 backdrop-blur-sm border-border shadow-2xl max-w-md mx-auto mb-8">
                    <CardContent className="p-8">
                        <div className="mb-6">
                            <Navigation className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
                            <h2 className="text-2xl font-bold text-foreground mb-3">
                                Oops! You seem lost in the Himalayas...
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                The trail you're looking for has vanished into the mist. 
                                Don't worry, even the best explorers take wrong turns sometimes!
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">8,848m</div>
                                <div className="text-xs text-muted-foreground">Elevation</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-accent">-25°C</div>
                                <div className="text-xs text-muted-foreground">Temperature</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">∞</div>
                                <div className="text-xs text-muted-foreground">Adventure</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105 group">
                            <Home className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                            Back to Base Camp
                        </Button>
                    </Link>
                    
                    <Link to="/packages">
                        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105">
                            <Compass className="w-5 h-5 mr-2" />
                            Explore Tours
                        </Button>
                    </Link>
                </div>

                {/* Footer Message */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        Need a guide? Our sherpas are ready to help you find your way!
                    </p>
                </div>
            </div>

            {/* Floating particles background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 10}s`
                        }}
                    />
                ))}
            </div>

            {/* Add custom animations to your index.css */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(180deg); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes float-medium {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                @keyframes float-fast {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                .animate-float { animation: float 6s ease-in-out infinite; }
                .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
                .animate-float-medium { animation: float-medium 5s ease-in-out infinite; }
                .animate-float-fast { animation: float-fast 3s ease-in-out infinite; }
                .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
            `}</style>
        </div>
    );
};

export default ErrorPage;