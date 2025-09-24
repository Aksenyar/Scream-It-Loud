// Sistema de gestión de comentarios
        class CommentsSystem {
            constructor() {
                this.comments = [];
                this.loadComments();
                this.initEventListeners();
                this.updateCommentCount();
            }

            initEventListeners() {
                const form = document.getElementById('comment-form');
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.addComment();
                });
            }

            loadComments() {
                // En un entorno real, cargaría desde una base de datos
                // Por ahora iniciamos con array vacío
                this.comments = [];
            }

            addComment() {
                const authorName = document.getElementById('author-name').value.trim();
                const authorEmail = document.getElementById('author-email').value.trim();
                const commentText = document.getElementById('comment-text').value.trim();

                if (!authorName || !commentText) {
                    alert('Por favor, completa los campos obligatorios.');
                    return;
                }

                if (commentText.length > 500) {
                    alert('El comentario no puede superar los 500 caracteres.');
                    return;
                }

                const newComment = {
                    id: Date.now(),
                    author: authorName,
                    email: authorEmail,
                    content: commentText,
                    date: new Date(),
                    timestamp: Date.now()
                };

                this.comments.unshift(newComment);
                this.renderComments();
                this.updateCommentCount();
                this.clearForm();
                
                // Mostrar mensaje de éxito
                this.showSuccessMessage();
            }

            clearForm() {
                document.getElementById('comment-form').reset();
            }

            showSuccessMessage() {
                const originalText = document.querySelector('.submit-btn').textContent;
                const btn = document.querySelector('.submit-btn');
                btn.textContent = '✅ ¡Comentario publicado!';
                btn.style.backgroundColor = 'rgb(164, 199, 43)';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = 'rgb(223, 43, 12)';
                }, 3000);
            }

            renderComments() {
                const commentsList = document.getElementById('comments-list');
                const noComments = document.getElementById('no-comments');

                if (this.comments.length === 0) {
                    noComments.style.display = 'block';
                    return;
                }

                noComments.style.display = 'none';
                
                commentsList.innerHTML = this.comments.map(comment => `
                    <div class="comment" data-comment-id="${comment.id}">
                        <div class="comment-header">
                            <span class="comment-author">🎸 ${this.escapeHtml(comment.author)}</span>
                            <span class="comment-date">${this.formatDate(comment.date)}</span>
                        </div>
                        <div class="comment-content">
                            ${this.escapeHtml(comment.content)}
                        </div>
                    </div>
                `).join('');
            }

            updateCommentCount() {
                const count = this.comments.length;
                const countElement = document.getElementById('comment-count');
                countElement.textContent = `${count} comentario${count !== 1 ? 's' : ''}`;
            }

            formatDate(date) {
                const now = new Date();
                const diffTime = Math.abs(now - date);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
                const diffMinutes = Math.ceil(diffTime / (1000 * 60));

                if (diffMinutes < 60) {
                    return `hace ${diffMinutes} minuto${diffMinutes !== 1 ? 's' : ''}`;
                } else if (diffHours < 24) {
                    return `hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
                } else if (diffDays < 7) {
                    return `hace ${diffDays} día${diffDays !== 1 ? 's' : ''}`;
                } else {
                    return date.toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                }
            }

            escapeHtml(text) {
                const map = {
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#039;'
                };
                return text.replace(/[&<>"']/g, function(m) { return map[m]; });
            }
        }

        // Inicializar el sistema de comentarios cuando se carga la página
        document.addEventListener('DOMContentLoaded', () => {
            new CommentsSystem();
        });
   
        authorEmail: (valor) => {
        if (!valor.trim()) {
            return { valido: false, mensaje: 'El email es obligatorio' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(valor)) {
            return { valido: false, mensaje: 'Ingresa un email válido (ejemplo: nombre@dominio.com)' };
        }
        if (valor.length > 100) {
            return { valido: false, mensaje: 'El email no puede exceder 100 caracteres' };
        }
        return { valido: true, mensaje: '' };
    }