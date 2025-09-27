import { Plane, MapPin, Globe, Luggage } from "lucide-react";

const Loading = ({ message = "Loading your adventure...", subMessage = "Preparing something amazing for you" }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] bg-background text-center px-4 py-12">

            <div className="relative mb-8">
                <div className="relative w-24 h-24">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Plane className="h-12 w-12 text-primary animate-pulse" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Globe className="h-20 w-20 text-muted-foreground/20 animate-spin-slow" />
                    </div>
                    <div className="absolute top-2 left-4">
                        <MapPin className="h-5 w-5 text-accent animate-bounce" />
                    </div>
                    <div className="absolute bottom-2 right-4">
                        <Luggage className="h-5 w-5 text-accent animate-bounce delay-300" />
                    </div>
                </div>
            </div>
            <div className="space-y-3 max-w-md">
                <h2 className="text-2xl font-semibold text-foreground animate-pulse">
                    {message}
                </h2>
                
                <p className="text-muted-foreground text-sm">
                    {subMessage}
                </p>
            </div>
            <div className="flex space-x-2 mt-6">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.2}s` }}
                    />
                ))}
            </div>

            <div className="w-48 h-1 bg-muted rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-primary rounded-full animate-progress"></div>
            </div>
        </div>
    );
};

export const BookingLoading = () => (
    <Loading 
        message="Confirming your booking..."
        subMessage="Securing your spot for an unforgettable journey"
    />
);

export const PackageLoading = () => (
    <Loading 
        message="Discovering amazing packages..."
        subMessage="Curating the best travel experiences for you"
    />
);

export const ProfileLoading = () => (
    <Loading 
        message="Loading your profile..."
        subMessage="Getting your travel preferences ready"
    />
);

export const SearchLoading = () => (
    <Loading 
        message="Searching for adventures..."
        subMessage="Exploring destinations that match your dreams"
    />
);

export default Loading;