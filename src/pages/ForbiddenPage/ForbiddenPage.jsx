import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock, Home, ArrowLeft, AlertTriangle } from 'lucide-react';

const ForbiddenPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-red-50/30 to-orange-50/20 dark:from-background dark:via-red-950/10 dark:to-orange-950/10 flex items-center justify-center p-4">
            <div className="max-w-2xl mx-auto text-center">
                {/* Animated Icons */}
                <div className="relative mb-8">
                    <div className="relative h-48 mb-8">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative">
                                {/* Main Shield with Lock */}
                                <div className="relative">
                                    <Shield className="h-32 w-32 text-red-400/60 animate-pulse" />
                                    <Lock className="h-16 w-16 text-red-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                                </div>
                                
                                {/* Floating Warning Triangles */}
                                <AlertTriangle className="h-12 w-12 text-yellow-500 absolute -top-4 -left-4 animate-pulse delay-1000" />
                                <AlertTriangle className="h-10 w-10 text-orange-500 absolute -bottom-2 -right-2 animate-pulse delay-500" />
                            </div>
                        </div>
                    </div>

                    {/* 403 Text */}
                    <div className="relative mb-6">
                        <h1 className="text-8xl font-bold text-foreground relative">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                                4
                            </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                                0
                            </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-red-500">
                                3
                            </span>
                        </h1>
                    </div>
                </div>

                {/* Message Card */}
                <Card className="bg-card/50 backdrop-blur-sm border-border shadow-2xl max-w-md mx-auto mb-8">
                    <CardContent className="p-8">
                        <div className="mb-6">
                            <Lock className="h-16 w-16 text-red-500 mx-auto mb-4 animate-pulse" />
                            <h2 className="text-2xl font-bold text-foreground mb-3">
                                Access Denied!
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                You don't have permission to access this area. This section is restricted to authorized personnel only.
                            </p>
                        </div>

                        {/* Security Info */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="text-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                                <Shield className="h-6 w-6 text-red-500 mx-auto mb-2" />
                                <div className="text-sm font-semibold text-foreground">Protected Area</div>
                            </div>
                            <div className="text-center p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                                <Lock className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                                <div className="text-sm font-semibold text-foreground">Authorization Required</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Possible Reasons */}
                <Card className="bg-card/30 border-border mb-8">
                    <CardContent className="p-6">
                        <h3 className="font-semibold text-foreground mb-3">Why you might be seeing this:</h3>
                        <ul className="text-sm text-muted-foreground space-y-2 text-left">
                            <li className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                You're not logged into an authorized account
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                Your session may have expired
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                You don't have the required permissions
                            </li>
                        </ul>
                    </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 font-semibold shadow-lg transition-all duration-300 hover:scale-105 group">
                            <Home className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                            Back to Home
                        </Button>
                    </Link>
                    
                    <Link to="/auth/login">
                        <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50 px-6 py-3 font-semibold transition-all duration-300 hover:scale-105">
                            <Lock className="w-4 h-4 mr-2" />
                            Login Again
                        </Button>
                    </Link>

                    <Button 
                        variant="ghost" 
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Go Back
                    </Button>
                </div>

                {/* Contact Support */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        If you believe this is an error, please contact support.
                    </p>
                </div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-red-300/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 7}s`
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ForbiddenPage;