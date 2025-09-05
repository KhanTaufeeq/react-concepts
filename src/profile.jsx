import React from 'react';

function Profile(props) {
    return (
        <div title='props' class="card">
            <div class="card-inner">
                <div class="card-front">
                    <h2>{props.userName}</h2>
                </div>
                <div class="card-back">
                    <img src={props.userImageURL} alt="srk" title='props.userImageURL' />
                    <h2 title='props.userName'>{props.userName}</h2>
                    <p title='props.userDescription'>{props.userDescription}</p>
                </div>
            </div>
        </div>

    )
}

export default Profile;

export function ProfilePage() {
    return (
        <div className='profiles'>
        <h1>Props Explanation</h1>
        <div className='grid-div'>
          <Profile count="1" userImageURL='https://assets.gqindia.com/photos/670df1ac73d6da14916a3d70/master/w_1600,c_limit/SRK.jpg' userName="Shah Rukh Khan" userDescription="Shah Rukh Khan (SRK) is an iconic Indian actor, producer, and philanthropist, often called the 'King of Bollywood' for his immense success and global following. Known for his 'rags-to-riches' story and versatile performances, he began his career in television before transitioning to mainstream films, achieving superstardom in the 1990s and beyond." />
          <Profile count="2" userImageURL='https://i.guim.co.uk/img/media/b76d91ded27c0705d0cd97a77cf41d367c62c72b/0_63_1659_995/master/1659.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=0d310a2721660164b9fcab415564b6ac' userName="Virat Kholi" userDescription="Virat Kohli is an Indian international cricketer widely regarded as one of the greatest batsmen of all time. A right-handed middle-order batsman, he has represented India in all three formats of the game and holds numerous records, including the most centuries in One-Day Internationals (ODIs)."/>
          <Profile count="3" userImageURL='https://conteudo.imguol.com.br/c/esporte/d2/2022/01/17/cristiano-ronaldo-posa-com-trofeu-especial-do-fifa-the-best-pela-grandeza-de-sua-carreira-1642453300351_v2_450x600.jpg' userName="Cristiano Ronaldo" userDescription="Cristiano Ronaldo is a Portuguese professional footballer and a generational icon, celebrated for his exceptional goal-scoring, athleticism, and relentless work ethic as one of the greatest players in history. He holds numerous individual records, including the most goals in professional matches (over 900), and has won five Ballon d'Or awards." />
          <Profile count="4" userImageURL='https://i.pinimg.com/736x/19/86/53/1986534b80900df5a70dfdc26d0b2d01.jpg' userName="Muhammad Ali" userDescription="Muhammad Ali was an American professional boxer, social activist, and cultural icon, widely considered the greatest heavyweight boxer of all time. Born Cassius Marcellus Clay Jr., he won an Olympic gold medal in 1960, became a three-time world heavyweight champion, and later became a controversial but globally recognized figure for his religious convictions and refusal to serve in the Vietnam War" />
          <Profile count="5" userImageURL='https://i.pinimg.com/736x/bb/8c/60/bb8c606aa37828933b4bff0f5a56ed16.jpg' userName="Khabib Nurmagomedov" userDescription="Khabib Nurmagomedov is a retired Russian mixed martial artist famous for his undefeated record of 29 wins and 0 losses, holding the UFC Lightweight Championship for a period. Nicknamed 'The Eagle,' he is widely regarded as one of the greatest MMA fighters of all time, known for his dominant wrestling and grappling skills." />
          <Profile count="6" userImageURL = "https://www.nme.com/wp-content/uploads/2016/10/84843405_ratemy_jackson_01-696x1064.jpg"  userName= "Michael Jackson" userDescription= "Michael Jackson was a groundbreaking American singer, songwriter, dancer, and philanthropist, known as the 'King of Pop'. He achieved massive fame as a child with the Jackson 5 before a colossal solo career, revolutionizing music videos and popularizing dance moves like the moonwalk. His 1982 album Thriller remains the best-selling album of all time, and his career broke racial barriers in the music industry."/>
        </div>
      </div>
    )
}


