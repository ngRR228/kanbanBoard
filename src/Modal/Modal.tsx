import styles from "./Modal.module.css"
type ModalProps = {
modalActive: boolean ,
setModalActive: React.Dispatch<React.SetStateAction<boolean>>
}
export default function Modal ({ modalActive , setModalActive }: ModalProps) {

    return (
        <div className={`${styles.modal} ? ${modalActive ? styles.modal_active : ''}`} onClick={()=> setModalActive(false)}>
            <div className={styles.modal__content} onClick={e => e.stopPropagation()}>
                    <p>Modal</p>  
                </div>      
        </div>
    )
} 