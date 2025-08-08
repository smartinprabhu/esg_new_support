'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';

interface Parameter {
  id: string;
  title: string;
  scope: string;
  category: string;
  type: 'mandatory' | 'voluntary';
  selected: boolean;
}

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ParameterSelectionPage() {
  const [selectedCategory, setSelectedCategory] = useState('Environmental');
  const [selectedSubcategory, setSelectedSubcategory] = useState('Energy');
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm here to help you select the right ESG parameters based on your chosen standards. I can assist with understanding parameter requirements, suggesting mandatory vs voluntary metrics, and explaining how different parameters align with reporting frameworks like BRSR, GRI, or IFRS.",
      timestamp: new Date()
    }
  ]);
  const [parameters, setParameters] = useState<Parameter[]>([
    {
      id: '1',
      title: 'Electricity Consumption from Grid',
      scope: 'Scope 1 • kWh • Environmental',
      category: 'Environmental',
      type: 'mandatory',
      selected: true
    },
    {
      id: '2',
      title: 'Renewable Energy Consumption from Onsite Sources',
      scope: 'Scope 1 • kWh • Environmental',
      category: 'Environmental',
      type: 'voluntary',
      selected: false
    },
    {
      id: '3',
      title: 'Solar Energy Generated from Onsite Panels',
      scope: 'Scope 1 • kWh • Environmental',
      category: 'Environmental',
      type: 'voluntary',
      selected: false
    },
    {
      id: '4',
      title: 'Total Energy Consumption',
      scope: 'Scope 1 • kWh • Environmental',
      category: 'Environmental',
      type: 'mandatory',
      selected: true
    }
  ]);

  const categories = [
    { name: 'Environmental', icon: 'ri-leaf-line', subcategories: ['Energy', 'Water', 'Waste', 'Emissions', 'Biodiversity'] },
    { name: 'Social', icon: 'ri-group-line', subcategories: ['Health & Safety', 'Training', 'Diversity', 'Community'] },
    { name: 'Governance', icon: 'ri-building-line', subcategories: ['Board Composition', 'Ethics', 'Risk Management', 'Compliance'] }
  ];

  const suggestedPrompts = [
    "What are the mandatory parameters for BRSR reporting?",
    "Which energy parameters should I prioritize for my manufacturing company?",
    "Help me understand the difference between Scope 1, 2, and 3 emissions",
    "What social parameters are most important for employee wellbeing?",
    "Which governance metrics are required for listed companies?",
    "How do I choose between voluntary and mandatory parameters?"
  ];

  const toggleParameter = (id: string) => {
    setParameters(prev => prev.map(param => 
      param.id === id ? { ...param, selected: !param.selected } : param
    ));
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(chatInput),
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('mandatory') || lowerInput.includes('brsr')) {
      return 'For BRSR compliance, mandatory parameters include:\n\n• Energy consumption (electricity, fuel, renewable)\n• Water withdrawal and consumption\n• Waste generation by type\n• Air emissions (CO2, NOx, SOx)\n• Employee health & safety metrics\n• Board diversity and composition\n\nThese are required for all listed companies in India. Would you like me to help you identify these parameters in your current selection?';
    }

    if (lowerInput.includes('energy') || lowerInput.includes('electricity')) {
      return 'For energy parameters, I recommend focusing on:\n\n**Mandatory:**\n• Total energy consumption\n• Electricity consumption from grid\n• Fuel consumption by type\n\n**Voluntary but Important:**\n• Renewable energy consumption\n• Energy intensity ratios\n• Solar/wind energy generated onsite\n\nFor manufacturing companies, energy intensity per unit of production is particularly valuable. Which industry sector are you in?';
    }

    if (lowerInput.includes('scope') || lowerInput.includes('emissions')) {
      return 'ESG emissions are categorized into three scopes:\n\n**Scope 1:** Direct emissions from owned/controlled sources (fuel combustion, company vehicles)\n\n**Scope 2:** Indirect emissions from purchased electricity, steam, heating\n\n**Scope 3:** All other indirect emissions in value chain (business travel, supplier emissions, product lifecycle)\n\nScope 1 & 2 are typically mandatory for most frameworks, while Scope 3 is increasingly important but often voluntary.';
    }

    if (lowerInput.includes('social') || lowerInput.includes('employee')) {
      return 'Key social parameters for employee wellbeing include:\n\n**Health & Safety:**\n• Workplace injury rates\n• Fatality incidents\n• Safety training hours\n\n**Training & Development:**\n• Average training hours per employee\n• Skill development programs\n• Leadership development initiatives\n\n**Diversity & Inclusion:**\n• Gender diversity ratios\n• Minority representation\n• Pay equity metrics\n\nWould you like me to suggest specific metrics for any of these areas?';
    }

    if (lowerInput.includes('governance')) {
      return 'Essential governance parameters include:\n\n**Board Composition:**\n• Independent director percentage\n• Gender diversity on board\n• Board meeting attendance\n\n**Ethics & Compliance:**\n• Code of conduct violations\n• Anti-corruption training\n• Whistleblower mechanisms\n\n**Risk Management:**\n• Risk assessment frequency\n• Cybersecurity incidents\n• Data privacy compliance\n\nFor listed companies, board composition metrics are typically mandatory.';
    }

    return 'I can help you select the right ESG parameters based on your reporting standards and industry. Some key areas I can assist with:\n\n• Understanding mandatory vs voluntary parameters\n• Industry-specific parameter recommendations\n• Alignment with BRSR, GRI, IFRS standards\n• Setting up measurement frameworks\n\nWhat specific aspect would you like guidance on?';
  };

  const handlePromptClick = (prompt: string) => {
    setChatInput(prompt);
  };

  const selectedCount = parameters.filter(p => p.selected).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumb Navigation */}
      <div className="px-6 pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <Link href="/" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Home
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <Link href="/planning" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            ESG Planning
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <span className="text-emerald-600 font-medium">Parameter Selection</span>
        </nav>
      </div>

      <div className="flex relative">
        {/* Sidebar Categories */}
        <div className="w-64 bg-white border-r min-h-screen p-4">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Categories</h2>

          {categories.map((category) => (
            <div key={category.name} className="mb-2">
              <button
                onClick={() => setSelectedCategory(category.name)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors whitespace-nowrap ${
                  selectedCategory === category.name
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className={category.icon}></i>
                </div>
                <span className="text-sm font-medium">{category.name}</span>
                {selectedCategory === category.name && (
                  <div className="w-5 h-5 flex items-center justify-center ml-auto">
                    <i className="ri-arrow-down-s-line"></i>
                  </div>
                )}
              </button>

              {selectedCategory === category.name && (
                <div className="ml-8 mt-2 space-y-1">
                  {category.subcategories.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`block w-full text-left px-3 py-1 rounded text-sm transition-colors whitespace-nowrap ${
                        selectedSubcategory === sub
                          ? 'bg-emerald-50 text-emerald-600 font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedCategory} - {selectedSubcategory}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedCount} of {parameters.length}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setShowChat(!showChat)}
                  className={`px-4 py-2 text-sm border rounded-lg transition-colors whitespace-nowrap flex items-center space-x-2 ${
                    showChat ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-robot-line"></i>
                  </div>
                  <span>AI Assistant</span>
                </button>
                <button className="px-4 py-2 text-sm text-gray-600 border rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  View Selected
                </button>
                <button className="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap">
                  Save
                </button>
              </div>
            </div>

            {/* Parameters List */}
            <div className="space-y-3">
              {parameters.map((parameter) => (
                <div
                  key={parameter.id}
                  className="bg-white border rounded-lg p-4 hover:border-emerald-200 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center mt-1">
                      <input
                        type="checkbox"
                        checked={parameter.selected}
                        onChange={() => toggleParameter(parameter.id)}
                        className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900 mb-1">
                            {parameter.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {parameter.scope}
                          </p>
                        </div>

                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                            parameter.type === 'mandatory' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {parameter.type === 'mandatory' ? 'Mandatory' : 'Voluntary'}
                          </span>
                          <button className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer">
                            <i className="ri-information-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Link href="/planning/standards">
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors whitespace-nowrap cursor-pointer">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-left-line"></i>
                  </div>
                  <span>Back to Standards</span>
                </button>
              </Link>

              <div className="flex items-center space-x-3">
                <button className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors whitespace-nowrap">
                  Previous
                </button>
                <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap">
                  Next
                </button>
                <Link href="/planning/baseline">
                  <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer">
                    Continue to Baseline
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* AI Chat Assistant Panel */}
        {showChat && (
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l z-50 flex flex-col">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-4 flex items-center justify-between text-white">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-robot-line"></i>
                </div>
                <div>
                  <h3 className="font-semibold">ESG Assistant</h3>
                  <p className="text-xs text-emerald-100">Parameter Selection Helper</p>
                </div>
              </div>
              <button 
                onClick={() => setShowChat(false)}
                className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded cursor-pointer"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>

            {/* Suggested Prompts */}
            <div className="p-4 bg-gray-50 border-b">
              <p className="text-sm text-gray-600 mb-3">Quick start prompts:</p>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {suggestedPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => handlePromptClick(prompt)}
                    className="w-full text-left p-2 text-xs bg-white rounded border hover:border-emerald-200 hover:bg-emerald-50 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg text-sm ${
                      message.type === 'user'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    <div className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-emerald-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about ESG parameters..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-send-plane-line"></i>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
