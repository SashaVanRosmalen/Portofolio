class Shrek extends HTMLElement {
    connectedCallback() {
        this.style.width = "12px";
        this.style.height = "12px";
        this.style.backgroundColor = "#70D6B2";
        this.style.borderRadius = "50%";
        this.style.display = "inline-block";
    }
}

customElements.define("green-dot", Shrek);