// Generated from: tests/login.feature
import { test } from "playwright-bdd";

test.describe('User Authentication', () => {

  test('Successful login with valid credentials', async ({ Given, When, Then, And, page }) => { 
    await Given('I navigate to the Travelfika home page', null, { page }); 
    await And('I click the sign-in link', null, { page }); 
    await When('I enter the email "vonak40929@brixozu.com" and password "vonak40929@brixozu.coM"', null, { page }); 
    await And('I click the Sign In button', null, { page }); 
    await Then('I should be successfully logged in', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests/login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I navigate to the Travelfika home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And I click the sign-in link","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When I enter the email \"vonak40929@brixozu.com\" and password \"vonak40929@brixozu.coM\"","stepMatchArguments":[{"group":{"start":18,"value":"\"vonak40929@brixozu.com\"","children":[{"start":19,"value":"vonak40929@brixozu.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":56,"value":"\"vonak40929@brixozu.coM\"","children":[{"start":57,"value":"vonak40929@brixozu.coM","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And I click the Sign In button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should be successfully logged in","stepMatchArguments":[]}]},
]; // bdd-data-end