import SvgIcon from '@/components/icons-svg'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

const ButtonLanguage = () => {
    const { i18n, t } = useTranslation()
    const { themeType } = useSelector(state => state.sysTheme)

    const languageArr = [
        {
            id: 'en',
            name: 'English'
        },
        {
            id: 'zh',
            name: '中文'
        }
    ]

    const onItemClick = (item) => {
        console.log('Switching language to:', item.id);
        i18n.changeLanguage(item.id)
    }

    return (
        <div className="theme_btn w-4 h-4 cursor-pointer rounded-sm duration-200 outline-none hover:bg-zinc-100/60 dark:hover:bg-zinc-900 relative">
            <div className=" guide-theme w-4 h-4 p-1 cursor-pointer rounded-sm duration-200 outline-none hover:bg-zinc-100/60 dark:hover:bg-zinc-900">
                <SvgIcon name="guide"
                    size={20}
                    fillClass={themeType.type == 'dark' ? '#e4e4e7' : '#18181b'}
                />
            </div>
            {
                <div className=' absolute -left-[3.75rem] z-50 theme_btn-child'>
                    <div
                        className=' p-1 dark:bg-zinc-900 border rounded-md dark:border-zinc-700'
                    ><div className="w-[150px] overflow-hidden"
                    >
                            {
                                languageArr.map(item => (
                                    <div key={item.id} className="flex items-center  p-1 cursor-pointer rounded hover:bg-zinc-100/60 dark:hover:bg-zinc-800"
                                        onClick={() => onItemClick(item)}
                                    >
                                        <span className="text-zinc-800 dark:text-zinc-300 text-[0.35rem] ml-1">{
                                            item.name
                                        }</span>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default ButtonLanguage