const contact = document.querySelector('[data-email]');

if (contact && navigator.clipboard?.writeText) {
	const button = contact.querySelector('button');
	const link = contact.querySelector('a');
	const status = contact.querySelector('[role="status"]');

	if (button && link && status) {
		let timer;
		button.disabled = false;
		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(link.textContent.trim());
				status.textContent = 'Email copied';
			} catch {
				status.textContent = 'Couldn’t copy email';
			}
			clearTimeout(timer);
			timer = setTimeout(() => {
				status.textContent = '';
			}, 2400);
		});
	}
}
