import { test, expect } from '@playwright/test';

// Add delay between tests to avoid overwhelming the website
test.afterEach(async () => {
  await new Promise(resolve => setTimeout(resolve, 2000)); // 2 second delay between tests
});

//testcase: Pos_Fun_0001

test('Pos_Fun_0001: Standard Greeting', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama gedhara giyaa, namuth ikmanata aaye avaa';
  const expectedSinhala = 'මම ගෙදර ගියා, නමුත් ඉක්මනට ආයෙ අවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0001 executed successfully');

});

//testcase: Pos_Fun_0002

test('Pos_Fun_0002: Negative sentence with present tense', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama ehema karannee naehae';
    const expectedSinhala = 'මම එහෙම කරන්නේ නැහැ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0002 executed successfully');

});

//testcase: Pos_Fun_0003

test('Pos_Fun_0003:Polite request phrase ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = '  karuNaakara mata udav karanna puLuvandha? ';
    const expectedSinhala = 'කරුණාකර මට උඩව් කරන්න පුළුවන්ද? ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0003 executed successfully');

});
//testcase: Pos_Fun_0004

test('Pos_Fun_0004:Complex conditional sentence ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = '	oyaa enava nam, mama balan innavaa ';
    const expectedSinhala = 'ඔයා එනව නම්, මම බලන් ඉන්නවා ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0003 executed successfully');

}); 
//testcase: Pos_Fun_0005

test('Pos_Fun_0005: Informal greeting with slang', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'ela machan! kohomadha?';
    const expectedSinhala = 'එල මචන්! කොහොමද?';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0006

test('Pos_Fun_0006: Multi-word expression', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mata baya naee';
    const expectedSinhala = 'මට බය නෑ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0007
test('Pos_Fun_0007:Properly spaced compound words', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama paan kanna yanavaa';
    const expectedSinhala = 'මම පාන් කන්න යනවා';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0008
test('Pos_Fun_0008:Repeated words for emphasis', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'hari hari yanna';
    const expectedSinhala = 'හරි හරි යන්න';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0009
test('Pos_Fun_0009:Very polite request', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'samaavenna, mata eeka karanna puLuvan veyidha?';
    const expectedSinhala = 'සමාවෙන්න, මට ඒක කරන්න පුළුවන් වෙයිද?';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0010
test('Pos_Fun_0010:Mixed language with brand name', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mata WhatsApp message ekak evanna';
    const expectedSinhala = 'මට WhatsApp message එකක් එවන්න';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0011
test('Pos_Fun_0011:Sentence with English place name', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'api Kandy yanna hadhannee';
    const expectedSinhala = 'අපි Kandy යන්න හදන්නේ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0012
test('Pos_Fun_0012:Abbreviation in context', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'NIC eka gena enna';
    const expectedSinhala = 'NIC එක ගෙන එන්න';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0013
test('Pos_Fun_0013:Currency amount in sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mata Rupees 5000 oona';
    const expectedSinhala = 'මට Rupees 5000 ඕන';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0014
test('Pos_Fun_0014:Multi-line input', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama gedhara yanavaa.oyath enavadha?';
    const expectedSinhala = 'මම ගෙදර යනවා.ඔයත් එනවද?';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0015
test('Pos_Fun_0015:Moderately polite request', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'puLuvannam mata eeka evanna';
    const expectedSinhala = 'පුළුවන්නම් මට ඒක එවන්න';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0016
test('Pos_Fun_0016:Simple sentence with future action', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama heta bankuvata yanavaa';
    const expectedSinhala = 'මම හෙට බන්කුවට යනවා';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0017
test('Pos_Fun_0017:Compound sentence with daily activities', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama gedhara giyaa, namuth kaeema kanna epaa';
    const expectedSinhala = 'මම ගෙදර ගියා, නමුත් කෑම කන්න එපා';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0018
test('Pos_Fun_0018:Complex sentence with condition', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'oyaa enavaanam, mata kathaa karannee naehae';
    const expectedSinhala = 'ඔයා එනවානම්, මට කතා කරන්නේ නැහැ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0019
test('Pos_Fun_0019:Properly spaced three-word sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama bath kanna oonee';
    const expectedSinhala = 'මම බත් කන්න ඕනේ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0020
test('Pos_Fun_0020:Moderately polite request', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'puLuvannam mata eeka evanna';
    const expectedSinhala = 'පුළුවන්නම් මට ඒක එවන්න';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0021
test('Pos_Fun_0021:Sentence with city name', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama Galle yanna hadhannee';
    const expectedSinhala = 'මම Galle යන්න හදන්නේ';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0022
test('Pos_Fun_0022:Sentence with city name', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mama iiLaGa sathiyee university yanna plan karalaa thiyenavaa. mama computer science karanna hadhannee. dhaen oona subjects padam karanna thiyenavaa. mama heta lecture ekatath yanavaa. passe library ekatath yanava books ganna. mama adha university hostel ekee inna hadhannee. mata heta thiyena studies eehema successful venavaa kiyala loku vishvaasayak thiyenavaa.';
    const expectedSinhala = 'මම ඊළඟ සතියේ university යන්න plan කරලා තියෙනවා. මම computer science කරන්න හදන්නේ. දැන් ඕන subjects පඩම් කරන්න තියෙනවා. මම හෙට lecture එකටත් යනවා. පස්සෙ library එකටත් යනව books ගන්න. මම අද university hostel එකේ ඉන්න හදන්නේ. මට හෙට තියෙන studies ඒහෙම successful වෙනවා කියල ලොකු විශ්වාසයක් තියෙනවා.';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0023
test('Pos_Fun_0023:Technical term in sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mata computer ekak ganna oona';
    const expectedSinhala = 'මට computer එකක් ගන්න ඕන';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});
//testcase: Pos_Fun_0024
test('Pos_Fun_0024:Technical term in sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

    const singlishInput = 'mata kathaavak pavathvanna oona';
    const expectedSinhala = 'මට කතාවක් පවත්වන්න ඕන';

    const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
    await expect(inputField).toBeVisible();

    await inputField.fill('');
    await inputField.fill(singlishInput);

    // Wait a moment for the translation to process
    await page.waitForTimeout(3000);

    const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

    // Wait for the output field to not be empty before checking content
    await expect(outputField).not.toBeEmpty({ timeout: 20000 });
    await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

    console.log('Test Pos_Fun_0005 executed successfully');

});




//testcase: Pos_Fun_00025

test('Pos_Fun_00025: Completely joined sentence', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mamagedharayanavaaoyaathenavadha?';
  const expectedSinhala = 'මම ගෙදර යනවා ඔයාත් එනවද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00025 executed successfully');

});
//testcase: Pos_Fun_00026
test('Pos_Fun_00026: Mixed uppercase Singlish', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'MAMA GEDHARA YANAVA';
  const expectedSinhala = 'මම ගෙදර යනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00026 executed successfully');

});
//testcase: Pos_Fun_00027
test('Pos_Fun_00027: Excessive repetition for emphasis', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'balanna balanna balanna balanna balanna';
  const expectedSinhala = 'බලන්න බලන්න බලන්න බලන්න බලන්න';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00027 executed successfully');

});
//testcase: Pos_Fun_00028
test('Pos_Fun_00028:Random characters string', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'bxyz 123 !@#';
  const expectedSinhala = '(Should remain unchanged)';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00028 executed successfully');

});
//testcase: Pos_Fun_00029

test('Pos_Fun_00029:Unrecognized slang term', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'eka kohedha gihilla?';
  const expectedSinhala = 'එක කොහෙද ගිහිල්ල?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00029 executed successfully');

});
//testcase: Pos_Fun_00030

test('Pos_Fun_00030:Code mixed with text', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'if(x>5){print("hi");} mama gedhara yanavaa';
  const expectedSinhala = 'if(x>5){print("hi");} මම ගෙදර යනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00030 executed successfully');

});
//testcase: Pos_Fun_00031

test('Pos_Fun_00031:Only punctuation marks', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = '!!!???';
  const expectedSinhala = '(Should remain unchanged)';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00031 executed successfully');

});
//testcase: Pos_Fun_00032

test('Pos_Fun_00032:Uncommon slang phrase', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'eka bQQ kiyapan';
  const expectedSinhala = 'එක බීක්ඛු කියපන්';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00032 executed successfully');

});
//testcase: Pos_Fun_00033

test('Pos_Fun_00033:Extremely long meaningless string', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
  const expectedSinhala = '(Should remain unchanged or error)';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00033 executed successfully');

});
//testcase: Pos_Fun_00034

test('Pos_Fun_00034:Unusual character combination', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'qqq xxx zzz';
  const expectedSinhala = '(Should remain unchanged or error)';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.fill(singlishInput);
  
  // Wait a moment for the translation to process
  await page.waitForTimeout(3000);

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  // Wait for the output field to not be empty before checking content
  await expect(outputField).not.toBeEmpty({ timeout: 20000 });
  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_00034 executed successfully');

});
