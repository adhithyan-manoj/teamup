import { SignIn, SignUp, useAuth } from '@clerk/react';
import { Check, ChevronLeft, ChevronRight, Loader2, MapPin } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isClerkKeyConfigured } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { apiClient } from '@/services/api';
import type { AgeGroup } from '@/types';
import { cn } from '@/utils/cn';

interface OnboardingGame {
  id: string;
  slug: string;
  name: string;
  requires_physical_location: boolean;
  game_categories: { slug: string; name: string } | null;
}

interface OnboardingArea {
  id: string;
  slug: string;
  name: string;
}

interface OnboardingLanguage {
  id: string;
  code: string;
  name: string;
}

interface OnboardingOptionsResponse {
  games: OnboardingGame[];
  areas: OnboardingArea[];
  languages: OnboardingLanguage[];
}

export function SignInPage() {
  if (!isClerkKeyConfigured) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <StatusBanner
          variant="warning"
          title="Clerk Publishable Key Missing"
          description="Add VITE_CLERK_PUBLISHABLE_KEY to .env to render the Clerk SignIn component."
          action={
            <Link to="/">
              <Button variant="outline" size="sm">
                Back to Landing
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/home"
      />
    </div>
  );
}

export function SignUpPage() {
  if (!isClerkKeyConfigured) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <StatusBanner
          variant="warning"
          title="Clerk Publishable Key Missing"
          description="Add VITE_CLERK_PUBLISHABLE_KEY to .env to render the Clerk SignUp component."
          action={
            <Link to="/">
              <Button variant="outline" size="sm">
                Back to Landing
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/onboarding"
      />
    </div>
  );
}

export function OnboardingPage() {
  const navigate = useNavigate();
  const { getToken } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [options, setOptions] = useState<OnboardingOptionsResponse>({
    games: [],
    areas: [],
    languages: [],
  });

  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
  const [selectedGameIds, setSelectedGameIds] = useState<string[]>([]);
  const [selectedLanguageIds, setSelectedLanguageIds] = useState<string[]>([]);
  const [selectedAreaId, setSelectedAreaId] = useState<string>('');

  useEffect(() => {
    let active = true;
    async function loadOptions() {
      try {
        const res = await apiClient.get<OnboardingOptionsResponse>(
          '/onboarding/options'
        );
        if (active) {
          setOptions(res.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load onboarding options from server.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadOptions();
    return () => {
      active = false;
    };
  }, []);

  const needsPhysicalArea = useMemo(() => {
    return options.games
      .filter((g) => selectedGameIds.includes(g.id))
      .some((g) => g.requires_physical_location);
  }, [options.games, selectedGameIds]);

  const toggleItem = (list: string[], id: string, setter: (v: string[]) => void) => {
    setter(
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
    );
  };

  const handleSubmit = async () => {
    if (!ageGroup) {
      setError('Please select your age group.');
      return;
    }
    if (selectedGameIds.length === 0) {
      setError('Please select at least one game.');
      return;
    }
    if (selectedLanguageIds.length === 0) {
      setError('Please select at least one preferred language.');
      return;
    }
    if (needsPhysicalArea && !selectedAreaId) {
      setError('Please select your local Changanassery area for physical games.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const token = await getToken();
      await apiClient.post(
        '/onboarding/complete',
        {
          ageGroup,
          gameIds: selectedGameIds,
          languageIds: selectedLanguageIds,
          areaId: needsPhysicalArea ? selectedAreaId : selectedAreaId || null,
        },
        token
      );
      navigate('/home', { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not complete onboarding.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          <span>Loading onboarding options...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="brand">Step {step} of 3</Badge>
          <span className="text-xs text-slate-500">Essential Setup</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-brand-600 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <h1 className="pt-2 text-2xl font-bold text-slate-900">
          Set up your TeamUp profile
        </h1>
        <p className="text-sm text-slate-600">
          Just a few quick essentials so we can match you with the right
          players. You can add skill levels and availability later.
        </p>
      </div>

      {error && (
        <div className="mb-4">
          <StatusBanner variant="error" title="Onboarding Error" description={error} />
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && '1. Select your age group'}
            {step === 2 && '2. Choose your preferred games'}
            {step === 3 && '3. Languages & local area'}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  value: '18_and_above' as const,
                  title: '18 and above',
                  desc: 'College students, working adults, and senior players.',
                },
                {
                  value: 'below_18' as const,
                  title: 'Below 18',
                  desc: 'Includes safety restrictions on adult-minor private messaging.',
                },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setAgeGroup(item.value)}
                  className={cn(
                    'flex flex-col items-start rounded-xl border p-4 text-left transition-colors',
                    ageGroup === item.value
                      ? 'border-brand-600 bg-brand-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-semibold text-slate-900">
                      {item.title}
                    </span>
                    {ageGroup === item.value && (
                      <Check className="h-4 w-4 text-brand-600" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              {(['outdoor', 'indoor', 'online'] as const).map((catSlug) => {
                const catGames = options.games.filter(
                  (g) => g.game_categories?.slug === catSlug
                );
                if (catGames.length === 0) return null;
                return (
                  <div key={catSlug} className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {catSlug === 'outdoor'
                        ? 'Outdoor Sports'
                        : catSlug === 'indoor'
                          ? 'Indoor & Recreational'
                          : 'Online Games'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {catGames.map((game) => {
                        const selected = selectedGameIds.includes(game.id);
                        return (
                          <button
                            key={game.id}
                            type="button"
                            onClick={() =>
                              toggleItem(
                                selectedGameIds,
                                game.id,
                                setSelectedGameIds
                              )
                            }
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                              selected
                                ? 'border-brand-600 bg-brand-600 text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            )}
                          >
                            {selected && <Check className="h-3.5 w-3.5" />}
                            {game.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-800">
                  Preferred languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {options.languages.map((lang) => {
                    const selected = selectedLanguageIds.includes(lang.id);
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            selectedLanguageIds,
                            lang.id,
                            setSelectedLanguageIds
                          )
                        }
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                          selected
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        )}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                        {lang.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {needsPhysicalArea && (
                <div className="space-y-2">
                  <label
                    htmlFor="onboarding-area"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-800"
                  >
                    <MapPin className="h-4 w-4 text-brand-600" />
                    Local area (Changanassery)
                  </label>
                  <select
                    id="onboarding-area"
                    value={selectedAreaId}
                    onChange={(e) => setSelectedAreaId(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  >
                    <option value="">Select your local area</option>
                    {options.areas.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500">
                    Used to prioritize nearby teammates for outdoor and indoor
                    games.
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <Button
              variant="outline"
              disabled={step === 1 || submitting}
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            {step < 3 ? (
              <Button
                onClick={() => {
                  setError(null);
                  if (step === 1 && !ageGroup) {
                    setError('Please select your age group to continue.');
                    return;
                  }
                  if (step === 2 && selectedGameIds.length === 0) {
                    setError('Please select at least one game to continue.');
                    return;
                  }
                  setStep((s) => (s === 1 ? 2 : 3));
                }}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button disabled={submitting} onClick={handleSubmit}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Complete Setup
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
