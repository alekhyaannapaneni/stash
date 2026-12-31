import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

import type {
    Session,
    User,
} from '@supabase/supabase-js';

import { AppState, Platform } from 'react-native';
import { supabase } from '../lib/supabase';

interface AuthContextType {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    authError: string | null;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<
    AuthContextType | undefined
>(undefined);

export function AuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [session, setSession] =
        useState<Session | null>(null);

    const [isLoading, setIsLoading] =
        useState(true);

    const [authError, setAuthError] =
        useState<string | null>(null);

    useEffect(() => {
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            (_event, currentSession) => {
                setSession(currentSession);
                setIsLoading(false);
            }
        );

        let active = true;

        supabase.auth.getSession()
            .then(({ error }) => {
                if (active && error) {
                    setAuthError(error.message);
                    setIsLoading(false);
                }
            })
            .catch(() => {
                if (active) {
                    setAuthError(
                        'Unable to restore your session.'
                    );
                    setIsLoading(false);
                }
            });

        const appStateSubscription =
            Platform.OS !== 'web'
                ? AppState.addEventListener(
                    'change',
                    (state) => {
                        if (state === 'active') {
                            supabase.auth.startAutoRefresh();
                        } else {
                            supabase.auth.stopAutoRefresh();
                        }
                    }
                )
                : undefined;

        if (Platform.OS !== 'web') {
            if (AppState.currentState === 'active') {
                supabase.auth.startAutoRefresh();
            } else {
                supabase.auth.stopAutoRefresh();
            }
        }

        return () => {
            active = false;
            subscription.unsubscribe();
            appStateSubscription?.remove();

            if (Platform.OS !== 'web') {
                supabase.auth.stopAutoRefresh();
            }
        };
    }, []);

    async function signOut() {
        const { error } =
            await supabase.auth.signOut({
                scope: 'local',
            });

        if (error) {
            throw error;
        }
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                isLoading,
                authError,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within an AuthProvider'
        );
    }

    return context;
}