#!/usr/bin/env node
// Test script to verify skills.js functionality
const skillsModule = require('./skills');

console.log('=== Testing Skills.js Module ===');
console.log('Total skills loaded:', skillsModule.totalSkills);
console.log('NPX Agents:', skillsModule.NPX_AGENTS.length);
console.log('Binary Agents:', skillsModule.BINARY_AGENTS.length);
console.log('Other Agents:', skillsModule.OTHER_AGENTS.length);

// Test search functionality
console.log('\n=== Testing Search Functionality ===');
const searchResults = skillsModule.searchSkills('code');
console.log('Search for "code":', searchResults.length, 'results');

// Test getSkill functionality
console.log('\n=== Testing getSkill Functionality ===');
const codeGuru = skillsModule.getSkill('code-guru');
console.log('Code Guru skill found:', codeGuru ? 'Yes' : 'No');
if (codeGuru) {
  console.log('Code Guru permissions:', codeGuru.permissions);
  console.log('Code Guru tools:', codeGuru.tools);
}

// Test getInvokeCommand functionality
console.log('\n=== Testing getInvokeCommand Functionality ===');
const invokeCommand = skillsModule.getInvokeCommand('code-guru');
console.log('Code Guru invoke command:', invokeCommand);

// Test ACP_REGISTRATION
console.log('\n=== Testing ACP_REGISTRATION ===');
console.log('ACP Registration ID:', skillsModule.ACP_REGISTRATION.id);
console.log('ACP Registration Name:', skillsModule.ACP_REGISTRATION.name);
console.log('ACP Registration Version:', skillsModule.ACP_REGISTRATION.version);

// Test getSummary
console.log('\n=== Testing getSummary ===');
const summary = skillsModule.getSummary();
console.log('Summary:', JSON.stringify(summary, null, 2));

// Test category distribution
console.log('\n=== Testing Category Distribution ===');
console.log('NPX Agents:')
skillsModule.NPX_AGENTS.forEach(agent => {
  console.log('  -', agent.id, '(', agent.name, ')');
});

console.log('\nBinary Agents:')
skillsModule.BINARY_AGENTS.forEach(agent => {
  console.log('  -', agent.id, '(', agent.name, ')');
});

console.log('\nOther Agents:')
skillsModule.OTHER_AGENTS.forEach(agent => {
  console.log('  -', agent.id, '(', agent.name, ')');
});

console.log('\n=== Skills.js Module Test Complete ===');