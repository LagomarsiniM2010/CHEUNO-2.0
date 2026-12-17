from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components
st.set_page_config(page_title='CHEMUNO | Worldgineer',page_icon='⚗️',layout='wide',initial_sidebar_state='collapsed')
st.markdown('<style>.block-container{padding:0.5rem 0.5rem;max-width:1500px} [data-testid="stHeader"]{display:none} .stApp{background:#101d20}</style>',unsafe_allow_html=True)
p=Path(__file__).parent
components.html((p/'game.html').read_text().replace('/* DATA */',(p/'data.js').read_text()),height=780,scrolling=True)
