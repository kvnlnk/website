<script>
	import { EMAIL } from '$lib/config.js';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let submitted = $state(false);
	let error = $state('');

	function handleSubmit(e) {
		const form = e.target;
		const data = new FormData(form);

		fetch('https://formsubmit.co/kevin.lingk@proton.me', {
			method: 'POST',
			body: data
		})
			.then((res) => {
				if (res.ok) {
					submitted = true;
					error = '';
					name = '';
					email = '';
					message = '';
				} else {
					error = 'Something went wrong. Please try again or email me directly.';
				}
			})
			.catch(() => {
				error = 'Network error. Please email me directly at ' + EMAIL;
			});

		// Prevent default redirect
		e.preventDefault();
	}
</script>

<section id="contact" class="border-t border-crt-border py-16">
	<div class="mx-auto w-full max-w-2xl px-4">
		<h2 class="glow font-display text-4xl text-crt-green sm:text-5xl">$ ./send-message</h2>
		<p class="mt-3 text-sm sm:text-base">
			Have a question, an idea, or just want to say hi? Drop me a message.
		</p>

		<div class="mt-8">
			{#if submitted}
				<div class="border border-crt-green bg-crt-panel p-6">
					<p class="text-crt-green">message sent ── exit 0</p>
					<p class="mt-2 text-sm text-crt-faint">I'll get back to you as soon as possible.</p>
				</div>
			{:else}
				<form onsubmit={handleSubmit} class="flex flex-col gap-4">
					<input type="hidden" name="_subject" value="Portfolio Contact" />
					<input type="hidden" name="_captcha" value="true" />
					<input type="text" name="_honey" class="hidden" style="display:none" />

					<div class="flex flex-col gap-2">
						<label for="name" class="text-sm text-crt-faint">name:</label>
						<input
							type="text"
							id="name"
							name="name"
							bind:value={name}
							required
							class="w-full border border-crt-border bg-crt-panel px-3 py-2.5 text-sm text-crt-dim transition-colors outline-none placeholder:text-crt-faint/60 focus:border-crt-green"
							placeholder="your name"
						/>
					</div>

					<div class="flex flex-col gap-2">
						<label for="email" class="text-sm text-crt-faint">email:</label>
						<input
							type="email"
							id="email"
							name="email"
							bind:value={email}
							required
							class="w-full border border-crt-border bg-crt-panel px-3 py-2.5 text-sm text-crt-dim transition-colors outline-none placeholder:text-crt-faint/60 focus:border-crt-green"
							placeholder="your@email.com"
						/>
					</div>

					<div class="flex flex-col gap-2">
						<label for="message" class="text-sm text-crt-faint">message:</label>
						<textarea
							id="message"
							name="message"
							bind:value={message}
							required
							rows="5"
							class="w-full resize-none border border-crt-border bg-crt-panel px-3 py-2.5 text-sm text-crt-dim transition-colors outline-none placeholder:text-crt-faint/60 focus:border-crt-green"
							placeholder="your message..."
						></textarea>
					</div>

					{#if error}
						<p class="text-sm text-crt-amber">{error}</p>
					{/if}

					<div
						class="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
					>
						<p class="text-xs text-crt-faint">
							Or email me directly at <a
								href="mailto:{EMAIL}"
								class="text-crt-green underline transition-colors hover:text-crt-dim">{EMAIL}</a
							>
						</p>
						<button type="submit" class="btn-invert shrink-0">[ send ]</button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</section>
