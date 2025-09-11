const validifier = (() => {
    const postalRegEx = '^(F-)?\\d{5}$';
    // Vietnam postal codes must have exactly 5 digits

    const email = document.querySelector('#email');
    const postal = document.querySelector('#postal');

    const constraint = new RegExp(postalRegEx, '');

    function setUp() {
        email.addEventListener('oninput', () => {
            if (!email.checkValidity()) {
                email.setCustomValidity('I am expecting an email address!');
                email.reportValidity();
            } else {
                email.setCustomValidity('');
            }
        });
    }

    return { setUp };
})();

export { validifier };
