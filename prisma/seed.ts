import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main(){
  const providers = [
    { name:'Netflix', slug:'netflix', category:'VIDEO', popularity:100 },
    { name:'Hulu', slug:'hulu', category:'VIDEO', popularity:95 },
    { name:'Disney+', slug:'disney-plus', category:'VIDEO', popularity:94 },
    { name:'Prime Video', slug:'prime-video', category:'VIDEO', popularity:93 },
    { name:'Max (HBO)', slug:'max', category:'VIDEO', popularity:90 },
    { name:'Apple TV+', slug:'apple-tv-plus', category:'VIDEO', popularity:88 },
    { name:'Spotify', slug:'spotify', category:'MUSIC', popularity:97 },
    { name:'YouTube Premium', slug:'youtube-premium', category:'VIDEO', popularity:85 },
    { name:'Paramount+', slug:'paramount-plus', category:'VIDEO', popularity:79 },
    { name:'Peacock', slug:'peacock', category:'VIDEO', popularity:80 },
    { name:'Dropbox', slug:'dropbox', category:'STORAGE', popularity:70 },
    { name:'Google One', slug:'google-one', category:'STORAGE', popularity:78 },
    { name:'iCloud+', slug:'icloud-plus', category:'STORAGE', popularity:76 },
    { name:'Microsoft 365', slug:'microsoft-365', category:'PRODUCTIVITY', popularity:86 },
    { name:'Adobe Creative Cloud', slug:'adobe-cc', category:'PRODUCTIVITY', popularity:84 },
    { name:'Crunchyroll', slug:'crunchyroll', category:'VIDEO', popularity:72 },
    { name:'Duolingo Super', slug:'duolingo-super', category:'EDUCATION', popularity:68 },
    { name:'ChatGPT Plus', slug:'chatgpt-plus', category:'AI', popularity:83 },
    { name:'Pandora', slug:'pandora', category:'MUSIC', popularity:65 },
    { name:'Audible', slug:'audible', category:'MUSIC', popularity:75 },
  ] as const;

  for(const p of providers){
    const created = await prisma.provider.upsert({
      where:{ slug: p.slug },
      update:{},
      create:{
        ...p,
        platforms: ['WEB','APPLE','GOOGLE'],
        instructions: {
          create: [
            {
              platform:'WEB',
              steps:[
                'Open the provider website and sign in.',
                'Go to Account or Billing.',
                'Find Subscriptions or Membership.',
                'Select Cancel or Manage and confirm.'
              ]
            },
            {
              platform:'APPLE',
              steps:[
                'Open App Store > Account (your photo).',
                'Tap Account Settings > Subscriptions.',
                'Select this subscription, tap Cancel and confirm.'
              ],
              deepLink:'https://support.apple.com/118428'
            },
            {
              platform:'GOOGLE',
              steps:[
                'Open Google Play > Profile > Payments & subscriptions > Subscriptions.',
                'Select this subscription.',
                'Tap Cancel and follow prompts.'
              ],
              deepLink:'https://play.google.com/store/account/subscriptions'
            }
          ]
        }
      }
    });

    await prisma.providerAlias.upsert({
      where:{ alias: p.name.toLowerCase() },
      update:{},
      create:{ alias: p.name.toLowerCase(), providerId: created.id }
    });
  }

  console.log('Seeded providers.');
}

main().catch(e=>{ console.error(e); process.exit(1); }).finally(async()=>{ await prisma.$disconnect(); });
