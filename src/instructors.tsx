import cat from './assets/instructors/cat.jpg'
import christine from './assets/instructors/christine.jpg'
import evy from './assets/instructors/evy.jpg'
import fede from './assets/instructors/fede.jpg'
import fran from './assets/instructors/fran.jpg'
import helen from './assets/instructors/helen.jpg'
import helena from './assets/instructors/helena.jpg'
import kirsty from './assets/instructors/kirsty.jpg'
import sarah from './assets/instructors/sarah.jpg'
import erine from './assets/instructors/erine.jpg'

export function meta() {
  return [
    { title: 'Instructors | Westend Wellness' },
    { name: 'description', content: 'Meet the instructors at Westend Wellness, Dundee.' },
  ]
}

interface Instructor {
  name: string
  photo?: string
  // Tailwind object-position class, for photos that crop badly when centred
  photoPosition?: string
  bio?: string[]
}

const instructors: Instructor[] = [
  {
    name: 'Cat',
    photo: cat,
    photoPosition: 'object-top',
    bio: [
      'As a Physiotherapist and APPI Pilates Instructor, I apply my clinical experience and knowledge into every session. My approach combines injury prevention, rehabilitation and long-term strengthening.',
      'My professional and personal experiences have shown me how beneficial pilates can be for both physical and mental wellbeing and this is what makes me so passionate about teaching, and why I love my job. I love nothing more than working with and helping people achieve their goals.',
      'I’m looking forward to being a part of Westend Wellness, joining an amazing team, meeting some lovely new clients and working in the most beautiful venue.',
    ],
  },
  {
    name: 'Christine',
    photo: christine,
    bio: [
      'I’ve been teaching group exercise since 1998 and qualified as a Pilates instructor in 2000. Movement and fitness have been a huge part of my life, and I’m genuinely passionate about helping people feel stronger, healthier and more confident in themselves, both physically and mentally. I’m a dynamic and enthusiastic teacher who loves connecting with people and seeing them progress. I believe in always growing and developing, which is why I’m currently undertaking fully comprehensive Pilates training at Balans, expanding my knowledge across even more apparatus. For me, teaching is about sharing my experience, inspiring others and helping people feel the very best version of themselves.',
    ],
  },
  {
    name: 'Erine',
    photo: erine,
    bio: [
      "Hi, I’m Erine, a Pilates instructor with a background in Nursing. 🤍",
      "My Pilates journey began with mat Pilates in 2020, and I discovered reformer in 2022. Since then, it’s become something I genuinely love and a way of moving that really resonates with me.",
      "I love helping people feel stronger, more confident, and more connected to their bodies. My classes are a mix of mindful movement and a good workout, with a focus on meeting you where you are and making you feel supported. 🥰"
    ],
  },
  {
    name: 'Evy',
    photo: evy,
    photoPosition: 'object-[20%_center]',
    bio: [
      'Originally from Chicago, Evy is a yoga teacher and mobility coach currently based in Dundee, Scotland. In 2012, she completed her 200-hour teacher training in Power Vinyasa. Over the years, she has pursued certification in Restorative and Yin practices, with additional qualification as a Mobility Specialist. Currently, she is enrolled in a 300-hour teacher training, and believes deeply in the importance of ongoing study.',
      'As a teacher, she strives to provide an inclusive and supportive environment- a place for people to gather, move, breathe, expand, and explore together. Classes will stretch the mind and soften tension, while building strength and mobility in a considered manner. Evy guides practice with a heartfelt invitation for students to meet themselves and each other with curiosity and compassion.',
      'I feel delighted to join the team at Westend Wellness! The considered offerings of pilates, yoga, a weight room, and sports massage are amazing, and I look forward to the community that will grow in this gorgeous space!',
    ],
  },
  {
    name: 'Fede',
    photo: fede,
    bio: [
      'I\'m Fede, a personal trainer at Westend Wellness. I have a background in science and university teaching, alongside a lifelong passion for training, fitness and strength.',
      'I believe good training should be individualised, purposeful and enjoyable. Whether you\'re new to the gym, returning after a break or looking to take your training further, my aim is to help you build strength, confidence and make meaningful progress.',
      'I work with real people leading real lives, so training needs to fit around your goals, abilities and everyday commitments. My sessions are structured and supportive, helping you understand what you\'re doing, why you\'re doing it and how you\'re progressing.',
      'Ultimately, it\'s about building strength and healthy habits in a way that\'s realistic, sustainable and rewarding.',
    ],
  },
  {
    name: 'Fran',
    photo: fran,
    photoPosition: 'object-top',
    bio: [
      "Hi, I’m Francesca! I’m a Reformer Pilates enthusiast, a veggie food and Border Terrier lover.", 
      "My passion for Reformer Pilates blossomed while living in Sydney, Australia, where studios were everywhere!  Before moving to Dundee with my Scottish husband Craig, I trained and worked at a boutique studio in London.", 
      "I’m thrilled to begin my new role at Westend Wellness for many reasons including the state-of-the-art equipment, gorgeous decor and lovely owner Lucy."
    ],
  },
  {
    name: 'Helen',
    photo: helen,
    photoPosition: 'object-top',
    bio: [
      'Im Helen and im looking forward to welcoming you to a relaxed, friendly space where you can learn at your own pace. My goal is to help you build real strength, mobility, and confidence in how you move.',
      'I fell in love with Pilates after using it to safely rebuild my strength during my own injury recovery. Discovering Reformer Pilates showed me just how accessible and effective good movement can be, and I’ve been sharing that with clients ever since.',
      'I am an experienced instructor teaching Reformer and mat and currently completing my fully comprehensive BASI training across all Pilates apparatus. Whether you’re looking for a gentle, restorative session or a real challenge!, I’ll meet you where you’re at and help you feel your best.',
    ],
  },
  {
    name: 'Helena',
    photo: helena,
    bio: [
      'My name is Helena. I teach Reformer, Barre and I am also a Personal Trainer. I love combining Pilates with strength elements to help you feel amazing and strong. I have a passion for movement and hope that you feel that when you come to my class. My playlist is really important to me and I believe the right songs can push you & get you through challenging exercises.',
    ],
  },
  {
    name: 'Kirsty',
    photo: kirsty,
    photoPosition: 'object-top',
    bio: [
      'Come as you are. I’ll meet you there.',
      'You don’t need to be flexible. You don’t need to be strong. And you definitely don’t need to know what you’re doing before you walk through the door.',
      'That’s what I’m here for.',
      'I’m Kirsty, a qualified Mat & Reformer Pilates Instructor, and I want my classes to be somewhere you can switch off, challenge yourself and maybe surprise yourself a little along the way.',
      'Pilates has been part of my life for many years, but it became something much more personal after the birth of my daughter in 2024. Following a C-section, Pilates helped me rebuild my strength, reconnect with my body and realise just how powerful movement can be both physically and mentally. That experience ultimately led me to become an instructor.',
      'Now, I get to share that feeling with others.',
      'My classes are supportive, encouraging and designed to challenge you. I’ll guide you, help you understand the movement and encourage you to push that little bit more when you think you’ve reached your limit, whilst always respecting where your body is at that day.',
      'Because for me, the best part of Pilates isn’t performing the perfect exercise. It’s walking out of the studio thinking, “I didn’t know I could do that.” So, whether it’s your first ever class or your hundredth, I can’t wait to move with you at Westend Wellness.',
    ],
  },
  {
    name: 'Sarah',
    photo: sarah,
    bio: [
      'Hi I’m Sarah !! 💋',
      'I’ve been teaching Pilates for the past year and I’m all about classes that make you feel strong and challenged.',
      'Expect strength-focused classes with plenty of spicy core burners (my favourite), vibey playlists and a fun, welcoming atmosphere.',
      'I love helping people build confidence whilst making sure everyone feels comfortable, whether it’s your first class or your hundredth.',
      'Outside the studio, I’m all about balance. I love my wellness routines but I love heading out for a dance with cocktail (or 10). For me, Pilates is about feeling good, moving well and enjoying the process without taking life too seriously.',
      'I can’t wait to meet you in the studio and move together 🌶️ ❤️‍🔥',
    ],
  },
]

export default function Instructors() {
  return (
    <div className="bg-[#f8f7f3] text-gray-900">
      <section className="bg-[#5F6446] py-10 px-6 text-center text-white">
        <h1 className="text-4xl font-semibold">Our instructors</h1>
      </section>

      <ul className="max-w-4xl mx-auto py-10 px-6 flex flex-col gap-8">
        {instructors.map(({ name, photo, photoPosition = 'object-center', bio = [] }) => (
          <li
            key={name}
            className="bg-white rounded-2xl border border-[#5F6446]/20 shadow-sm overflow-hidden flex flex-col sm:flex-row"
          >
            <div className="w-full aspect-[4/3] sm:aspect-auto sm:w-56 sm:min-h-72 shrink-0 relative bg-[#5F6446]/10">
              {photo && (
                <img
                  src={photo}
                  alt={name}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${photoPosition}`}
                />
              )}
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-[#5F6446] mb-3">{name}</h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                {bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
