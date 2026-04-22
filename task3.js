let hobby = {
    name: "painting",
    isIndoor: true,
    weeklyHours: 5,
    tools: ["paintbrush", "canvas", "easel"],
    getHobbySummary: function() {
        return `I enjoy ${this.name}. ${this.isIndoor ? "It's an indoor hobby" : "It's an outdoor hobby"}. I spend about ${this.weeklyHours} hours per week using tools like: ${this.tools.join(", ")}.`;
    }
};

console.log(`I enjoy ${hobby.name}. ${hobby.isIndoor ? "It's an indoor hobby" : "It's an outdoor hobby"}. I spend about ${hobby.weeklyHours} hours per week using tools like: ${hobby.tools.join(", ")}.`);

console.log(hobby.getHobbySummary());