"use client";

import { HumoraWidget } from "@humora-io/widget";
import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase";

const HUMORA_SITEKEY =
  process.env.NEXT_PUBLIC_HUMORA_SITEKEY ?? "sk_live_sfnmo27d";
const HUMORA_API_URL = "https://api.humora.io";

export function GitHubSignInButton({
  initialError,
}: { initialError?: string | null } = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    initialError ?? null
  );
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  useEffect(() => {
    setErrorMessage(initialError ?? null);
  }, [initialError]);

  const handleVerifiedSignIn = async (token: string) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const verifyResponse = await fetch("/api/humora/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
        }),
      });

      const verifyResult = (await verifyResponse.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!verifyResponse.ok || !verifyResult.success) {
        throw new Error(verifyResult.error ?? "Human verification failed");
      }

      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          scopes: "read:user repo",
        },
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to sign in with GitHub"
      );
      setIsLoading(false);
      setIsVerificationOpen(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => {
          setErrorMessage(null);
          setIsVerificationOpen(true);
        }}
        disabled={isLoading}
        className="realm-button realm-button-primary rounded-none px-10 py-4 text-sm disabled:cursor-not-allowed disabled:opacity-55">
        {isLoading
          ? "Connecting to GitHub..."
          : "Verify and Sign In With GitHub"}
      </button>
      {errorMessage ? (
        <p className="text-sm text-[#ff9b9b]">{errorMessage}</p>
      ) : null}
      {isVerificationOpen ? (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[rgba(3,4,6,0.74)] px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="humora-verification-title">
          <div className="w-full max-w-[480px] overflow-hidden rounded-[24px] border border-[var(--b1)] bg-[var(--steel-1)] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-[var(--b1)] px-5 py-4">
              <div>
                <p
                  id="humora-verification-title"
                  className="font-[var(--font-head)] text-sm uppercase tracking-[0.14em] text-[var(--silver-0)]">
                  Human Verification
                </p>
                <p className="mt-1 text-xs text-[var(--silver-3)]">
                  Complete the Humora check to continue to GitHub.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsVerificationOpen(false)}
                disabled={isLoading}
                className="text-2xl leading-none text-[var(--silver-4)] transition-colors hover:text-[var(--silver-1)] disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close verification dialog">
                x
              </button>
            </div>

            <HumoraWidget
              sitekey={HUMORA_SITEKEY}
              apiUrl={HUMORA_API_URL}
              onPass={(token) => {
                setIsVerificationOpen(false);
                void handleVerifiedSignIn(token);
              }}
              onFail={() => {
                setErrorMessage("Human verification failed. Please try again.");
                setIsLoading(false);
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
