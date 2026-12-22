import spinnerIcon from '@/shared/assets/icons/spinner.svg'
import './Loader.scss'

export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <img className="loader__icon" src={spinnerIcon} alt="" />
    </div>
  )
}
