
// requires: client

// =====================================================
// LIVIDA — CLIENT KEY REGISTRATION
// =====================================================

KeyBindEvents.registry(event => {

    event.register('livida_previous', 'MOUSE_BUTTON_4')
        .mouseInputType()
        .inGame();

    event.register('livida_next', 'MOUSE_BUTTON_5')
        .mouseInputType()
        .inGame();
});
