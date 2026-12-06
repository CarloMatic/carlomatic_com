export interface VideoItem {
    id: string;
    title: string;
    channel: string;
    language: 'de' | 'en';
}

export interface PodcastItem {
    id: string;
    title: string;
    language: 'de' | 'en';
}

export const featuredVideos: VideoItem[] = [
    {
        id: 'JuOFBOZCe_0',
        title: 'Der Schlüssel zur langfristigen Mitarbeiterbindung - mit Carlo Matic von Interactive Pioneers | #058',
        channel: 'FounderFlow',
        language: 'de',
    },
    {
        id: 'DFxE53MLk8c',
        title: 'Besseres Recruiting mit einem Video-Chatbot. Interview mit Carlo Matic',
        channel: 'KarriereFunk',
        language: 'de',
    },
    {
        id: '9mKtXGiV92I',
        title: 'Aachen ohne Limits',
        channel: 'Stadtmagazin BAD AACHEN',
        language: 'de',
    },
    {
        id: 'uqrM-serb54',
        title: 'Vortrag Erstvorstellung Standortmarke "Aachen ohne Limits" im Digital Hub Aachen',
        channel: 'Place Branding Aachen e.V.',
        language: 'de',
    },
    {
        id: 'qpEKbOyfhC4',
        title: 'Geht nicht, gibt’s nicht - mit Carlo Matic von den Interactive Pioneers | #046',
        channel: 'FounderFlow',
        language: 'de',
    },
    {
        id: 'IeJMcCOKCKY',
        title: 'Carlo Matic - Ist er der vierte Samwer-Bruder?',
        channel: 'Venture TV',
        language: 'de',
    },
];

export const featuredPodcasts: PodcastItem[] = [
    {
        id: '5G2rZ3rzG4fk4QkGL8c4NV',
        title: 'Designerklärer: Wieviel Mut brauchst Du?',
        language: 'de',
    },
    {
        id: '6gd4t0aB1IUd8OLNVK9Ab7',
        title: 'Chancendenken: Wie arbeiten wir in Zukunft?',
        language: 'de',
    },
    {
        id: '6ZesONG5jE2vM1oBuAiIql',
        title: 'Unternehmertum & Innovation im Sport',
        language: 'de',
    },
];
