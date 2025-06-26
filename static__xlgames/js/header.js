document.addEventListener('DOMContentLoaded', () => {

	class HeaderOther {

		constructor(selector){

			this.$el = document.querySelector(selector);
			this.$otherMenu = document.querySelector('.other-menu');

			this.#setup();
		}

		#setup() {
			this.clickHandler = this.clickHandler.bind(this);
			this.$el.addEventListener('click', this.clickHandler);
		}

		clickHandler(event) {
			this.toggle();
		}

		get isOpen() {
			return this.$el.classList.contains('open');
		}

		toggle() {
			this.isOpen ? this.close() : this.open();
		}

		open() {
			this.$el.classList.add('open');
		}

		close() {
			this.$el.classList.remove('open');	
		}

	} // HeaderOther

	new HeaderOther('.header-other');

});