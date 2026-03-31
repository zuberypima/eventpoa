import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          "brand": "EventPoa",
          "tagline": "Digital Artisan",
          "engine_version": "Live Engine v2.5",
          "stepper": {
            "event_type": "Step 1",
            "event_details": "Step 2",
            "design": "Step 3",
            "guests": "Step 4",
            "generate": "Step 5"
          },
          "steps": {
            "step1": {
              "title": "What are we {{celebrating}}?",
              "celebrating_italic": "Celebrating?",
              "subtitle": "Choose an occasion to curate your designs.",
              "categories": {
                "birthday": "Birthday",
                "wedding": "Wedding",
                "corporate": "Corporate",
                "custom": "Custom",
                "birthday_desc": "Milestones & Parties",
                "wedding_desc": "Save the Date & Invites",
                "corporate_desc": "Galas & Mixers",
                "custom_desc": "Create From Scratch"
              }
            },
            "step2": {
              "title": "Plan Your {{event}}",
              "event_italic": "Event",
              "subtitle": "Fill in the key details for your invitation.",
              "labels": {
                "occasion": "The Occasion",
                "venue": "The Venue",
                "date": "The Date",
                "hour": "The Hour",
                "message": "Invitation Message"
              },
              "placeholders": {
                "title": "Event title...",
                "location": "Venue name...",
                "message": "Enter your personal message here..."
              },
              "suggestions_title": "Suggestions",
              "suggestions": {
                "Birthday": [
                  "Join us for a celebration of another year of joy and memories!",
                  "It's party time! We'd love for you to celebrate this special milestone with us.",
                  "Let's make some noise for another year around the sun. You're invited!"
                ],
                "Wedding": [
                  "We would be honored to have you witness our union and celebrate our love.",
                  "Together with our families, we invite you to join us on our special day.",
                  "Love is in the air! Please join us as we say 'I do'."
                ],
                "Corporate": [
                  "You are cordially invited to our annual networking gala.",
                  "Join us for an evening of professional excellence and collaborative spirit.",
                  "Celebrate our company's achievements with us at this special mixer."
                ],
                "Custom": [
                  "We're hosting a special gathering and would love to see you there!",
                  "You're invited to join us for a day of fun and connection.",
                  "Save the date for a unique event you won't want to miss!"
                ]
              },
              "buttons": {
                "back": "Back",
                "proceed": "Proceed to Design"
              }
            },
            "step3": {
              "title": "Curation & {{style}}",
              "style_italic": "Style",
              "subtitle": "Customize every pixel of your invitation card.",
              "editor": "Editor",
              "base_layout": "Base Layout",
              "templates_count": "{{count}} templates",
              "ai_generated": "AI Generated",
              "upload": "Upload",
              "custom_theme": "Custom Theme",
              "buttons": {
                "back": "Back",
                "proceed": "Add Guest List"
              }
            },
            "step4": {
              "title": "Guest {{list}}",
              "list_italic": "List",
              "subtitle": "Add up to 5 guests for free, or unlock unlimited for a small fee.",
              "labels": {
                "guest_name": "Full Name"
              },
              "buttons": {
                "add_guest": "Add Another Guest",
                "back": "Back",
                "proceed": "Generate All Cards",
                "unlock": "Unlock Unlimited Downloads"
              },
              "unlimited": "Unlimited"
            },
            "step5": {
              "title": "Your {{invitations}}",
              "invitations_italic": "Invitations",
              "subtitle": "Your custom-crafted cards are ready.",
              "buttons": {
                "download_all": "Download All (PNG)",
                "share": "Share",
                "back": "Back to Editor",
                "start_over": "Start New Event"
              }
            }
          },
          "common": {
            "loading": "Loading...",
            "saving": "Saving...",
            "processing": "Processing..."
          },
          "admin": {
            "dashboard": "Dashboard",
            "templates": "Templates",
            "settings": "Settings",
            "sign_out": "Sign Out",
            "admin_studio": "Admin Studio",
            "admin_dashboard": "Admin Dashboard",
            "templates_title": "Templates",
            "templates_subtitle": "Manage event design blueprints",
            "new_template": "New Template",
            "no_templates": "No templates yet",
            "no_templates_desc": "Create your first template to allow users to generate beautiful invitations.",
            "dynamic_fields": "{{count}} dynamic fields",
            "edit": "Edit",
            "loading_templates": "Loading templates...",
            "template_name": "Template Name",
            "upload_bg": "Upload Background",
            "uploading": "Uploading...",
            "add_text_field": "Add Text Field",
            "field_properties": "Field Properties",
            "label_user_form": "Label (Shows in User Form)",
            "color": "Color",
            "font_size": "Font Size",
            "delete_field": "Delete Field",
            "save_blueprint": "Save Blueprint",
            "saving_blueprint": "Saving...",
            "select_element": "Select an element on the canvas to edit its properties.",
            "no_bg": "No Background Image Uploaded"
          }
        }
      },
      sw: {
        translation: {
          "brand": "EventPoa",
          "tagline": "Fundi wa Kidijiti",
          "engine_version": "Injini Mubashara v2.5",
          "stepper": {
            "event_type": "Hatua ya 1",
            "event_details": "Hatua ya 2",
            "design": "Hatua ya 3",
            "guests": "Hatua ya 4",
            "generate": "Hatua ya 5"
          },
          "steps": {
            "step1": {
              "title": "Tunasherehekea {{celebrating}}?",
              "celebrating_italic": "nini?",
              "subtitle": "Chagua tukio ili kuandaa miundo yako.",
              "categories": {
                "birthday": "Siku ya Kuzaliwa",
                "wedding": "Harusi",
                "corporate": "Kishirika",
                "custom": "Maalum",
                "birthday_desc": "Matukio Muhimu & Sherehe",
                "wedding_desc": "Kumbuka Tarehe & Mialiko",
                "corporate_desc": "Gala & Mikutano",
                "custom_desc": "Anza Upya"
              }
            },
            "step2": {
              "title": "Panga {{event}} Yako",
              "event_italic": "Tukio",
              "subtitle": "Jaza maelezo muhimu ya mwaliko wako.",
              "labels": {
                "occasion": "Tukio/Sherehe",
                "venue": "Mahali",
                "date": "Tarehe",
                "hour": "Saa",
                "message": "Ujumbe wa Mwaliko"
              },
              "placeholders": {
                "title": "Jina la tukio...",
                "location": "Jina la mahali...",
                "message": "Andika ujumbe wako hapa..."
              },
              "suggestions_title": "Mapendekezo",
              "suggestions": {
                "Birthday": [
                  "Ungana nasi kwa sherehe ya mwaka mwingine wa furaha na kumbukumbu!",
                  "Ni wakati wa sherehe! Tungependa usherehekee hatua hii muhimu pamoja nasi.",
                  "Hebu tupige kelele kwa mwaka mwingine wa mafanikio. Umealikwa!"
                ],
                "Wedding": [
                  "Tungethamini sana uwepo wako kushuhudia muungano wetu na kusherehekea upendo wetu.",
                  "Pamoja na familia zetu, tunakualika ujiunge nasi katika siku yetu maalum.",
                  "Upendo umetanda! Tafadhali ungana nasi tunaposema 'Ndio, nakubali'."
                ],
                "Corporate": [
                  "Umealikwa kwa moyo mkunjufu kwenye gala yetu ya kila mwaka ya mitandao.",
                  "Ungana nasi kwa jioni ya ubora wa kitaaluma na roho ya ushirikiano.",
                  "Sherehekea mafanikio ya kampuni yetu pamoja nasi katika kikao hiki maalum."
                ],
                "Custom": [
                  "Tunaandaa mkutano maalum na tungependa kukuona hapo!",
                  "Umealikwa kujiunga nasi kwa siku ya furaha na uhusiano.",
                  "Hifadhi tarehe ya tukio la kipekee ambalo hutataka kulikosa!"
                ]
              },
              "buttons": {
                "back": "Rudi Nyuma",
                "proceed": "Endelea kwenye Muundo"
              }
            },
            "step3": {
              "title": "Maandalizi & {{style}}",
              "style_italic": "Mtindo",
              "subtitle": "Boresha kila sehemu ya kadi yako ya mwaliko.",
              "editor": "Mhariri",
              "base_layout": "Mpangilio wa Msingi",
              "templates_count": "Violezo {{count}}",
              "ai_generated": "Imetengenezwa na AI",
              "upload": "Pakia",
              "custom_theme": "Mtindo Maalum",
              "buttons": {
                "back": "Rudi Nyuma",
                "proceed": "Ongeza Orodha ya Wageni"
              }
            },
            "step4": {
              "title": "Orodha ya {{list}} Wageni",
              "list_italic": "Wageni",
              "subtitle": "Ongeza hadi wageni 5 bure, au fungua bila kikomo kwa malipo kidogo.",
              "labels": {
                "guest_name": "Jina Kamili"
              },
              "buttons": {
                "add_guest": "Ongeza Mgeni Mwingine",
                "back": "Rudi Nyuma",
                "proceed": "Tengeneza Kadi Zote",
                "unlock": "Fungua Mipakia Isiyo na Kikomo"
              },
              "unlimited": "Bila Kikomo"
            },
            "step5": {
              "title": "{{invitations}} Zako",
              "invitations_italic": "Mialiko",
              "subtitle": "Kadi zako maalum ziko tayari.",
              "buttons": {
                "download_all": "Pakua Zote (PNG)",
                "share": "Shiriki",
                "back": "Rudi kwenye Mhariri",
                "start_over": "Anza Tukio Jipya"
              }
            }
          },
          "common": {
            "loading": "Inapakia...",
            "saving": "Inahifadhi...",
            "processing": "Inashughulikia..."
          },
          "admin": {
            "dashboard": "Dashibodi",
            "templates": "Violezo",
            "settings": "Mipangilio",
            "sign_out": "Ondoka",
            "admin_studio": "Studio ya Admin",
            "admin_dashboard": "Dashibodi ya Admin",
            "templates_title": "Violezo",
            "templates_subtitle": "Simamia miundo ya mialiko yako",
            "new_template": "Kiolezo Kipya",
            "no_templates": "Hakuna violezo bado",
            "no_templates_desc": "Tengeneza kiolezo chako cha kwanza ili kuruhusu watumiaji kutengeneza mialiko mizuri.",
            "dynamic_fields": "Sehemu za {{count}} zinazobadilika",
            "edit": "Hariri",
            "loading_templates": "Inapakia violezo...",
            "template_name": "Jina la Kiolezo",
            "upload_bg": "Pakia Mandhari",
            "uploading": "Inapakia...",
            "add_text_field": "Ongeza Sehemu ya Maandishi",
            "field_properties": "Sifa za Sehemu",
            "label_user_form": "Lebo (Inaonekana kwenye Fomu ya Mtumiaji)",
            "color": "Rangi",
            "font_size": "Ukubwa wa Maandishi",
            "delete_field": "Futa Sehemu",
            "save_blueprint": "Hifadhi Ramani",
            "saving_blueprint": "Inahifadhi...",
            "select_element": "Chagua sehemu kwenye turubai ili kuhariri sifa zake.",
            "no_bg": "Hakuna Picha ya Mandhari Iliyopakiwa"
          }
        }
      }
    }
  });

export default i18n;
