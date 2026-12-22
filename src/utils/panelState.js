// Whether a full-screen panel (About, Projects, Skills, Experience) is open, so Esc can close the
// panel first and only open the pause menu when nothing else is open.
let open = false;
export const setPanelOpen = (value) => { open = value; };
export const isPanelOpen = () => open;
