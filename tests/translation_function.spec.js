import { test, expect } from '@playwright/test';

const testCases = [
  //Positive Functional Test Cases
  { id: 'Pos_Fun_0001',
    name: 'Convert an emotional apology expression',
    input: 'Anee mata samavenna.' },

  { id: 'Pos_Fun_0002', 
    name: 'Convert polite request expression',
    input: 'magee sahayata karuNaakaralaa udhav karanna puluvandha?' },

  { id: 'Pos_Fun_0003', 
    name: 'Convert gratitude expression',
    input: 'Oyaata godaak sthuthiyi.' },

  { id: 'Pos_Fun_0004', 
    name: 'Medium-length informational sentence',
    input: 'mama heta office yanna kalin magee aedhuma iron karaganna oonee..' },

  { id: 'Pos_Fun_0005', 
    name: 'Mixed-language input with slang + typo causes incorrect conversion',
    input: 'machan mama ipadhune ithaaliyee eth mata siQQhala hodhatama puluvan.' },

  { id: 'Pos_Fun_0006', 
    name: 'Covert Compound sentences (two ideas joined)',
    input: 'mata mee vaede adha ivara karoth, heta mata nidhahase inna puluvan.' },

  { id: 'Pos_Fun_0007', 
    name: 'Convert Complex sentences',
    input: 'eyaata ehema unee api nisaa.' },

  { id: 'Pos_Fun_0008', 
    name: 'Convert Imperative (commands) forms',
    input: 'kanna meeka.' },

  { id: 'Pos_Fun_0009', 
    name: 'Covert greeting phrase',
    input: 'suba paasku mQQgalYAyak veevaa.' },

  { id: 'Pos_Fun_0010', 
    name: 'Covert response.',
    input: 'ov, eeka vaarthaa karaa.' }, 

  { id: 'Pos_Fun_0011', 
    name: 'Convert Frequently used day-to-day expressions',
    input: 'mata mahansi.' },
  
  { id: 'Pos_Fun_0012', 
    name: 'Convert Multi-word expressions and frequent collocations',
    input: 'mata epaa.' },

  { id: 'Pos_Fun_0013', 
    name: 'Convert Repeated word expressions used for emphasis',
    input: 'dhuvanna dhuvanna.' },

  { id: 'Pos_Fun_0014', 
    name: 'Convert Tense variations',
    input: 'mata heta loku dhavasak.' },

  { id: 'Pos_Fun_0015', 
    name: 'Convert Negation patterns',
    input: 'Apoo mata eeka hariyannee nae.' },

  { id: 'Pos_Fun_0016', 
    name: 'Convert Singular usage and pronoun variations',
    input: 'Api chaarikaavak yamudha?' },

  { id: 'Pos_Fun_0017', 
    name: 'Convert Request forms with varying degrees of politeness',
    input: 'anee ehaata yannakoo.' },

  { id: 'Pos_Fun_0018', 
    name: 'Convert English technical/brand terms embedded in Singlish ',
    input: 'Mata Instagram giNumak vivRUtha karala dhennakoo.' },

  { id: 'Pos_Fun_0019', 
    name: 'Convert English abbreviations and short forms with punctuation mark.',
    input: 'mata TIN nombarayak ganna puLuvan kohomadha?' },

  { id: 'Pos_Fun_0020', 
    name: 'Convert Currency, time formats, dates, and units of measurement',
    input: 'Heta ee kiyannee 29/01/2026 12 PM mata Rs. 5,000,000/- hambenavaa.' },

  { id: 'Pos_Fun_0021', 
    name: 'Convert Paragraph-style input',
    input: 'siQQhabaahugea piyaa siQQhayeku siQQhayeku vuu athara ohugee mava mava vQQga kumarikaavak vuuvaaya. ohugee ath saha paa siQQhayekugee paya men viya. ohuta siQQhasiivali namin sohoyuriyak viya.' },

  { id: 'Pos_Fun_0022', 
    name: 'Convert Slang and colloquial phrasing',
    input: 'adoo machan uba thamayi dhavasee viirayaa!' },

  { id: 'Pos_Fun_0023', 
    name: 'Convert Slang and colloquial phrasing',
    input: 'Anee nikan palayan bQQ yanna.' },

  { id: 'Pos_Fun_0024', 
    name: 'Convert greeting phrase',
    input: 'aayubovan shri lQQkaa!' },

  //Negative Functional Test Cases
  { id: 'Neg_Fun_0001', 
    name: 'Convert Missing spaces / joined words',
    input: 'ekaadhapennanneenae' },

  { id: 'Neg_Fun_0002', 
    name: 'Convert sinhala grammer.',
    input: 'aneh mata mewa therenneh na aneh.' },

  { id: 'Neg_Fun_0003', 
    name: 'Convert Informal phrasing',
    input: 'oii oka deepan.' },

  { id: 'Neg_Fun_0004', 
    name: 'Convert Sentences containing places and common English words that should remain as they are',
    input: 'api eda train eke nuwara idan ena dawase thamai kadugannave naaya giyee.' },

  { id: 'Neg_Fun_0005', 
    name: 'Convert Interrogative (questions) forms',
    input: 'oyata godak amarui vage neh.' },

  { id: 'Neg_Fun_0006', 
    name: 'Convert Positive sentence forms',
    input: 'mama vibahagaya samath venava.' },

  { id: 'Neg_Fun_0007', 
    name: 'Convert Mixed case sensitive',
    input: 'mama EH viShayata aDharei.' },

  { id: 'Neg_Fun_0008', 
    name: 'Convert Inputs containing punctuation marks',
    input: 'magee nama savija!!!!!??' },

  { id: 'Neg_Fun_0009', 
    name: 'Convert random Inputs',
    input: 'ababijbewufhihef' },

  { id: 'Neg_Fun_0010', 
    name: 'Convert Line breaks (multi-line input)',
    input: 'mata eka loku prashnayak ' +
           'api eka passe kathakaragamu aneh.' },
  
  //Positive UI Test Case
  { id: 'Pos_UI_0001', 
    name: 'Convert Simple sinhala text using Word Autocorrect feature turn on',
    input: 'magee mav Bhaashaava siQQhala.' },

];  

for (const tc of testCases) {
  test(`${tc.id} - ${tc.name}`, async ({ page }) => {

    await page.goto('https://swifttranslator.com');

    await page.fill('textarea', tc.input);

    // real-time translation
    await page.waitForTimeout(3000);

    const pageText = await page.textContent('body');
    expect(pageText).toMatch(/[\u0D80-\u0DFF]/);
  });
}