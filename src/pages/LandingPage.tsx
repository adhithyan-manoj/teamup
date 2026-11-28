import {
  ArrowRight,
  Compass,
  Gamepad2,
  MapPin,
  MessageSquare,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

const categories = [
  {
    title: 'Outdoor Sports',
    games: 'Football, Cricket, Basketball, Volleyball, Tennis',
    description:
      'Find local players in Changanassery Town, Perunna, Vazhappally, and Kurisummoodu.',
    icon: Trophy,
  },
  {
    title: 'Indoor & Recreational',
    games: 'Chess, Carrom, Badminton, Table tennis, Pool',
    description:
      'Connect with nearby partners for evening chess at parks or weekend badminton.',
    icon: Users,
  },
  {
    title: 'Online Multiplayer',
    games: 'PUBG, BGMI, Free Fire, Valorant, Minecraft, Fortnite',
    description:
      'Match by preferred language, schedule, and play style with zero location limits.',
    icon: Gamepad2,
  },
];

const highlights = [
  {
    title: 'Smart Matchmaking',
    description:
      'Deterministic compatibility scoring across availability, area proximity, language, skill level, and playing style.',
    icon: Compass,
  },
  {
    title: 'Natural Language Search',
    description:
      'Describe who you need in plain English and let Gemini AI extract structured filters for real database matching.',
    icon: Sparkles,
  },
  {
    title: 'Real-Time Coordination',
    description:
      'Coordinate meeting places or private gaming room details through match group chats and direct messaging.',
    icon: MessageSquare,
  },
];

export function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge variant="brand">
              <MapPin className="h-3.5 w-3.5" />
              Changanassery, Kerala &amp; Online Multiplayer
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Find your people. <span className="text-brand-600">Play together.</span>
            </h1>
            <p className="text-lg text-slate-600">
              TeamUp helps you discover reliable teammates for local outdoor and
              indoor games or find language-matched online squads — without
              endless WhatsApp group messages.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/sign-up">
                <Button size="lg">
                  Create an account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/home">
                <Button variant="outline" size="lg">
                  Explore App Preview
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            One platform for every way you play
          </h2>
          <p className="mt-2 text-slate-600">
            Whether you need four players for an evening turf match or two
            Malayalam-speaking squadmates at 8 PM.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.title}>
                <CardContent className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {cat.title}
                  </h3>
                  <p className="text-xs font-medium text-brand-700">
                    {cat.games}
                  </p>
                  <p className="text-sm text-slate-600">{cat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Built for real match coordination
            </h2>
            <p className="mt-2 text-slate-600">
              Designed for college students, working adults, competitive gamers,
              and elderly recreational players.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <CardContent className="space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
