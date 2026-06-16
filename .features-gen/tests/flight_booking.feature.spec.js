// Generated from: tests/flight_booking.feature
import { test } from "playwright-bdd";

test.describe('Flight Booking Flow', () => {

  test('Successful one-way flight search', async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the flight booking home page', null, { page }); 
    await When('I select the "One way" trip option', null, { page }); 
    await And('I enter "ahme" as the departure city', null, { page }); 
    await And('I enter "toronto" as the destination city', null, { page }); 
    await And('I set the departure date to "Thursday, June 18th, 2026"', null, { page }); 
    await And('I click the "Search" button', null, { page }); 
    await Then('I should see a list of available flights from "AMD" to "YYZ"', null, { page }); 
    await And('the search results should be sorted by price', null, { page }); 
  });

  test('Successfully booking a selected flight', async ({ Given, When, Then, And, page }) => { 
    await Given('I have a list of available flights from "ahme" to "toronto"', null, { page }); 
    await When('I select the first flight in the results', null, { page }); 
    await And('I proceed to trip summary', null, { page }); 
    await And('I handle seat selection', null, { page }); 
    await And('I enter valid passenger details', null, { page }); 
    await And('I complete the payment process with valid credentials', null, { page }); 
    await Then('I should be redirected to the confirmation page', null, { page }); 
    await And('I should see a booking reference number (PNR)', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests/flight_booking.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I am on the flight booking home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I select the \"One way\" trip option","stepMatchArguments":[{"group":{"start":13,"value":"\"One way\"","children":[{"start":14,"value":"One way","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I enter \"ahme\" as the departure city","stepMatchArguments":[{"group":{"start":8,"value":"\"ahme\"","children":[{"start":9,"value":"ahme","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And I enter \"toronto\" as the destination city","stepMatchArguments":[{"group":{"start":8,"value":"\"toronto\"","children":[{"start":9,"value":"toronto","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And I set the departure date to \"Thursday, June 18th, 2026\"","stepMatchArguments":[{"group":{"start":28,"value":"\"Thursday, June 18th, 2026\"","children":[{"start":29,"value":"Thursday, June 18th, 2026","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And I click the \"Search\" button","stepMatchArguments":[{"group":{"start":12,"value":"\"Search\"","children":[{"start":13,"value":"Search","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see a list of available flights from \"AMD\" to \"YYZ\"","stepMatchArguments":[{"group":{"start":46,"value":"\"AMD\"","children":[{"start":47,"value":"AMD","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":55,"value":"\"YYZ\"","children":[{"start":56,"value":"YYZ","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And the search results should be sorted by price","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given I have a list of available flights from \"ahme\" to \"toronto\"","stepMatchArguments":[{"group":{"start":40,"value":"\"ahme\"","children":[{"start":41,"value":"ahme","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"toronto\"","children":[{"start":51,"value":"toronto","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I select the first flight in the results","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I proceed to trip summary","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And I handle seat selection","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I enter valid passenger details","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And I complete the payment process with valid credentials","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the confirmation page","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"And I should see a booking reference number (PNR)","stepMatchArguments":[]}]},
]; // bdd-data-end