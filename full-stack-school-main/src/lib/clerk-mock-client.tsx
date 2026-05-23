import React from 'react';

export const ClerkProvider = ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
);

export const UserButton = () => (
    <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
        Mock
    </div>
);

export const useUser = () => ({
    isSignedIn: true,
    user: {
        id: "user_2pXG0SJRn0M6J6K1",
        publicMetadata: { role: "admin" },
        firstName: "Jane",
        lastName: "Doe",
    }
});

export const useAuth = () => ({
    userId: "user_2pXG0SJRn0M6J6K1",
    sessionId: "sess_123",
    getToken: async () => "dummy_token",
});

export const useClerk = () => ({
    signOut: async () => console.log("Sign out mock"),
    openUserProfile: () => console.log("Open user profile mock"),
});

export const SignIn = () => <div>Sign In Mock</div>;
export const SignUp = () => <div>Sign Up Mock</div>;
export const SignedIn = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const SignedOut = ({ children }: { children: React.ReactNode }) => null;
export const UserProfile = () => <div>User Profile Mock</div>;
