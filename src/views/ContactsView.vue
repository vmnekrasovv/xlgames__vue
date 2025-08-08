<script setup>
	
</script>

<template>
	
	<main class="main-content page-contact">
					
		<section class="section section-page">
			
			<div class="container">
			
				<div class="section-top">
					<div class="section-title">
						<span>Contacts</span>
					</div>
				</div>

				<div class="contact">
					<div class="contact-email">
						info@xlgames.pro
					</div>

					<div class="socials">
						<a href="#" class="socials__item whatsapp"></a>
						<a href="#" class="socials__item discord"></a>
						<a href="#" class="socials__item telegram"></a>
					</div>

					<div class="contact-form box">
						<div class="section-title">
							<span>Send message</span>
						</div>

						<form action="" id="contactForm">
							<input class="input" type="text" name="name" autocomplete="off" placeholder="Name">
							<input class="input" type="email" name="email" autocomplete="off" placeholder="Email">
							<textarea class="textarea" name="text" placeholder="Message"></textarea>
						</form>

						<div class="contact-form__text">
							By selecting Send, any information you provide XLGAMES will be used in accordance  with <a href="#Privacy-Policy">Privacy Policy</a>. We may contact you regarding your submission.
						</div>

						<button class="button contact-form__button">Send</button>
					</div>
				</div>

			
			</div> <!-- /container -->

		</section>

	</main> <!-- /main-content -->

</template>

<style scoped lang="scss">

	
.page-contact {

	.section .container {
		max-width: 600px;
	}

}

.contact {
	

	&-email {
		font: var(--text-size-m);
		margin-bottom: 32px;
	}

	.socials {
		margin-bottom: 52px;
	}

	.contact-form.box {
		border-color: var(--color-orange);
		width: 100%;
		min-height: 480px;

		.section-title {
			margin-bottom: 32px;
		}

		form {
			width: 100%;
			height: 100%;
			margin-bottom: 24px;

			input {
				width: 100%;
				background: var(--color-dark)!important;
				color: #fff;
			    display: flex;
			    align-items: center;
			    transition: .2s;
			    border: 2px solid var(--color-grey-light);
			    margin-bottom: 16px;

			    &:placeholder {
			    	color: var(--color-grey-light);
			    }

				&:focus {
					border-color: var(--color-orange);
				}
			}

			textarea {
				width: 100%;
				background: var(--color-dark)!important;
				color: #fff;
				min-height: 100px;
				resize: none;

				&:focus {
					border-color: var(--color-orange);
				}
			}

			input, textarea {
				font: var(--text-size-m);
			}


		} // form


		.contact-form__text {
			color: var(--color-grey-light);
			font: var(--text-size-s);
			margin-bottom: 32px;
			a {
				text-decoration: none;
				color: #fff;
			}
		}

		.contact-form__button {
			width: 100%;
			display: block;
		}

	} //.contact-form
}

</style>