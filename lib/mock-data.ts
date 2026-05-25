import type { DogNearby, DangerReport, MatchListItem, MessagePublic } from '@/types'

export const MOCK_DOGS: DogNearby[] = [
  { id: 2, user_id: 2, name: 'Luna',    breed: 'Husky Syberyjski', age: 2, weight_kg: 22, energy_level: 5, energy_label: 'Hiperaktywna', photo_url: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&q=80', bio: 'Uwielbia śnieg i długie biegi!', is_visible: true, latitude: 52.218, longitude: 21.006, distance_m: 320 },
  { id: 3, user_id: 3, name: 'Max',     breed: 'Labrador',         age: 4, weight_kg: 34, energy_level: 4, energy_label: 'Aktywny',      photo_url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80', bio: 'Kocham piłkę i kąpiele.',       is_visible: true, latitude: 52.212, longitude: 20.998, distance_m: 480 },
  { id: 4, user_id: 4, name: 'Bella',   breed: 'Shih Tzu',         age: 3, weight_kg: 7,  energy_level: 3, energy_label: 'Umiarkowana',  photo_url: 'https://images.unsplash.com/photo-1530041539828-114de669390e?w=400&q=80', bio: 'Spokojna i przyjazna.',          is_visible: true, latitude: 52.220, longitude: 21.010, distance_m: 750 },
  { id: 5, user_id: 5, name: 'Rex',     breed: 'Owczarek Niem.',   age: 5, weight_kg: 38, energy_level: 5, energy_label: 'Hiperaktywny', photo_url: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&q=80', bio: 'Trening każdego dnia.',           is_visible: true, latitude: 52.209, longitude: 21.004, distance_m: 920 },
  { id: 6, user_id: 6, name: 'Coco',    breed: 'Pudel',            age: 2, weight_kg: 12, energy_level: 3, energy_label: 'Umiarkowana',  photo_url: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=400&q=80', bio: 'Inteligentna i śliczna.',        is_visible: true, latitude: 52.217, longitude: 20.996, distance_m: 1100 },
  { id: 7, user_id: 7, name: 'Buddy',   breed: 'Beagle',           age: 3, weight_kg: 15, energy_level: 4, energy_label: 'Aktywny',      photo_url: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&q=80', bio: 'Tropiciel zapachu!',             is_visible: true, latitude: 52.214, longitude: 21.012, distance_m: 1350 },
  { id: 8, user_id: 8, name: 'Lola',    breed: 'Buldog Francuski', age: 2, weight_kg: 11, energy_level: 2, energy_label: 'Spokojna',     photo_url: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?w=400&q=80', bio: 'Królewskie podejście do życia.', is_visible: true, latitude: 52.222, longitude: 21.001, distance_m: 1600 },
  { id: 9, user_id: 9, name: 'Charlie', breed: 'Złoty Retriever',  age: 6, weight_kg: 35, energy_level: 4, energy_label: 'Aktywny',      photo_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80', bio: 'Przyjaciel każdego człowieka.',  is_visible: true, latitude: 52.208, longitude: 20.993, distance_m: 1900 },
]

export const MOCK_DANGERS: DangerReport[] = [
  { id: 1, danger_type: 'poison',       description: 'Nieznany proszek pod krzakami przy ławce', latitude: 52.213, longitude: 20.997, alert_radius_m: 500, confirmed_count: 3, expires_at: new Date(Date.now() + 86400000).toISOString(), created_at: new Date(Date.now() - 3600000).toISOString(), distance_m: 363 },
  { id: 2, danger_type: 'wild_animals', description: 'Stado dzików przy fontannie, agresywne',   latitude: 52.218, longitude: 21.009, alert_radius_m: 500, confirmed_count: 1, expires_at: new Date(Date.now() + 86400000).toISOString(), created_at: new Date(Date.now() - 7200000).toISOString(), distance_m: 712 },
]

export const MOCK_MY_DOG = {
  id: 1, user_id: 1, name: 'Burek', breed: 'Golden Retriever',
  age: 3, weight_kg: 32.5, energy_level: 5, energy_label: 'Hiperaktywny',
  photo_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
  bio: 'Uwielbiam biegać po parku i pływać!', is_visible: true,
}

export const MOCK_MATCHES: MatchListItem[] = [
  { id: 1, dog_from: { id: 1, name: 'Burek', photo_url: MOCK_MY_DOG.photo_url, breed: 'Golden Retriever' }, dog_to: { id: 2, name: 'Luna', photo_url: MOCK_DOGS[0].photo_url, breed: 'Husky Syberyjski' }, status: 'matched', last_message: 'Hej! Może spotkamy się jutro w parku? 🐾', last_message_at: new Date(Date.now() - 600000).toISOString(), unread_count: 1, created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 2, dog_from: { id: 1, name: 'Burek', photo_url: MOCK_MY_DOG.photo_url, breed: 'Golden Retriever' }, dog_to: { id: 3, name: 'Max',  photo_url: MOCK_DOGS[1].photo_url, breed: 'Labrador' },         status: 'matched', last_message: 'Super, że Burek też lubi piłkę!',         last_message_at: new Date(Date.now() - 3600000).toISOString(),  unread_count: 0, created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: 3, dog_from: { id: 1, name: 'Burek', photo_url: MOCK_MY_DOG.photo_url, breed: 'Golden Retriever' }, dog_to: { id: 5, name: 'Rex',  photo_url: MOCK_DOGS[3].photo_url, breed: 'Owczarek Niem.' },   status: 'matched', last_message: null,                                    last_message_at: null,                                           unread_count: 0, created_at: new Date(Date.now() - 259200000).toISOString() },
]

export const MOCK_MESSAGES: Record<number, MessagePublic[]> = {
  1: [
    { id: 1, match_id: 1, sender_dog_id: 2, content: 'Cześć Burek! Podobasz mi się 🐾',                       is_read: true,  created_at: new Date(Date.now() - 86000000).toISOString() },
    { id: 2, match_id: 1, sender_dog_id: 1, content: 'Hej Luna! Też mi się podobasz! Gdzie zazwyczaj chodzisz na spacery?', is_read: true, created_at: new Date(Date.now() - 85000000).toISOString() },
    { id: 3, match_id: 1, sender_dog_id: 2, content: 'Głównie Pole Mokotowskie! Znasz?',                       is_read: true,  created_at: new Date(Date.now() - 84000000).toISOString() },
    { id: 4, match_id: 1, sender_dog_id: 1, content: 'Tak! Świetne miejsce, dużo przestrzeni 🌿',             is_read: true,  created_at: new Date(Date.now() - 83000000).toISOString() },
    { id: 5, match_id: 1, sender_dog_id: 2, content: 'Hej! Może spotkamy się jutro w parku? 🐾',              is_read: false, created_at: new Date(Date.now() - 600000).toISOString() },
  ],
  2: [
    { id: 6, match_id: 2, sender_dog_id: 3, content: 'Yo Burek! Widziałem że lubisz aportowanie!',            is_read: true,  created_at: new Date(Date.now() - 172000000).toISOString() },
    { id: 7, match_id: 2, sender_dog_id: 1, content: 'Tak! Mogę biegać godzinami za piłką 😄',                is_read: true,  created_at: new Date(Date.now() - 171000000).toISOString() },
    { id: 8, match_id: 2, sender_dog_id: 3, content: 'Super, że Burek też lubi piłkę!',                       is_read: true,  created_at: new Date(Date.now() - 3600000).toISOString() },
  ],
  3: [],
}
