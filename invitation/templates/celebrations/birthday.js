/* Cumpleaños. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20261231h';

export default [
    { key: 'birthday_pinata', label: 'Piñata', description: 'Estrella de siete picos con papel de China: un toque, se rompe y llueven dulces.', fonts: ['400 80px "Lilita One"', '500 18px "Nunito"'], opening: 'envelope', openingHint: 'Toca la piñata. ¡Dale, dale!', fitNames: true },
    { key: 'birthday_gift', label: 'Regalo', description: 'Una caja con moño de satín: se desata, salta la tapa y salen los globos.', fonts: ['400 80px "Yeseva One"', '500 18px "Mulish"'], opening: 'envelope', openingHint: 'Toca el moño para abrir', fitNames: true },
    { key: 'birthday_cinema', label: 'Función especial', description: 'Marquesina de cine con focos que se encienden, cartel de estreno y boleto.', fonts: ['400 80px "Limelight"', '400 18px "Barlow"'], fitNames: true },
    { key: 'birthday_rocket', label: 'Cohete', description: 'Cuenta regresiva, humo y despegue entre planetas, con tu foto en la ventanilla.', fonts: ['600 80px "Fredoka"'], opening: 'envelope', openingHint: 'Toca el cohete para despegar', fitNames: true },
    { key: 'birthday_number', label: 'El número', description: 'La edad gigante es el cartel, y tu foto se ve a través de ella.', fonts: ['900 200px "Anybody"', '500 18px "DM Sans"'], fitNames: true },
    { key: 'birthday_neon', label: 'Neón', description: 'Un letrero de neón que parpadea y se queda encendido sobre ladrillo.', fonts: ['400 80px "Grand Hotel"', '400 18px "Outfit"'], fitNames: true },
    { key: 'birthday_dino', label: 'Dinosaurios', description: 'Selva de papel recortado, un cuello largo que se asoma y un huevo a punto.', fonts: ['900 80px "Londrina Solid"', '500 18px "Quicksand"'], fitNames: true },
    { key: 'birthday_vinyl', label: 'Vinilo', description: 'Tu foto en la funda de un disco que sale a girar, con franjas de los setenta.', fonts: ['400 80px "Shrikhand"', '400 18px "Jost"'], fitNames: true },
].map((design) => celebration('birthday', design));
