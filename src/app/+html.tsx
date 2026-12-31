
import { ScrollViewStyleReset } from 'expo-router/html';
import type { ReactNode } from 'react';

export default function Root({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />

                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />

                <meta name="theme-color" content="#F8F7EF" />

                <title>stash</title>

                <meta
                    name="description"
                    content="A simple, savings-first personal budgeting app."
                />

                <ScrollViewStyleReset />

                <style>
                    {'body { background-color: #F8F7EF; }'}
                </style>
            </head>

            <body>{children}</body>
        </html>
    );
}
