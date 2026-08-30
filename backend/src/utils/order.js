export function makeOrderNumber(){return `SE${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random()*90+10)}`.slice(0,20)}
